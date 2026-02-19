import { pool } from "../plugins/pg";
import bcrypt from "bcryptjs";
import { apiErrors } from "../utils/apiErrors";
import { generateToken, secret_refresh_key } from "../utils/generateToken";
import jwt from "jsonwebtoken";
import { Request } from "express";

export const registerService = async (email: string, password: string) => {
  const hashedPassword = await bcrypt.hash(password, 8);

  const res = await pool.query(
    `
    insert into users 
    (email, password)
    values ($1, $2)
    returning email, id, role
    `,
    [email, hashedPassword],
  );

  return res.rows[0];
};
export const loginService = async (email: string, password: string) => {
  const res = await pool.query(
    `
    select * from users
    where email=$1
    `,
    [email],
  );

  if (!res.rows[0]) throw apiErrors.badRequest("Email is not registered");

  const isValid = await bcrypt.compare(password, res.rows[0].password);

  if (!isValid) throw apiErrors.badRequest("Wrong password");

  const { accessToken, refreshToken } = generateToken({
    id: res.rows[0].id,
    email: res.rows[0].email,
    role: res.rows[0].role,
  });

  await pool.query(
    `
    update users 
    set refresh_token = $1
    where id = $2
    `,
    [refreshToken, res.rows[0].id],
  );

  return {
    email,
    tokens: { accessToken, refreshToken },
  };
};
export const refreshService = async (refreshToken: string) => {
  if (!refreshToken) throw apiErrors.unauthorized("Unauthorized");

  let decoded: any;
  try {
    decoded = jwt.verify(refreshToken, secret_refresh_key);
  } catch (error: any) {
    throw apiErrors.unauthorized(error.message);
  }

  const res = await pool.query(
    `
    select * from users
    where id=$1
    `,
    [decoded.id],
  );

  if (res.rows[0].refresh_token !== refreshToken)
    throw apiErrors.unauthorized("not registered");

  const tokens = generateToken({
    id: res.rows[0].id,
    email: res.rows[0].email,
    role: res.rows[0].role,
  });

  await pool.query(
    `
    update users 
    set refresh_token = $1
    where id = $2
    `,
    [tokens.refreshToken, res.rows[0].id],
  );

  return tokens.accessToken;
};
export const logoutService = async (refreshToken: string) => {
  const res = await pool.query(
    `
    update users
    set refresh_token = NULL
    where refreshToken=$1
    `,
    [refreshToken],
  );

  return res.rows[0].email;
};
export const profileService = async (userId: number) => { //? через id 
  const res = await pool.query(
    `select email, role, id from users where id=$1`,
    [userId], //? id
  );
  return res.rows[0];
};
