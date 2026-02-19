import jwt from "jsonwebtoken";

export const secret_access_key = "access-14";
export const secret_refresh_key = "refresh-14";

interface IPayload {
  id: number;
  email: string;
  role: "ADMIN" | "USER";
}

export const generateToken = (payload: IPayload) => {
  const accessToken = jwt.sign(payload, secret_access_key, {
    expiresIn: "1m",
  });
  const refreshToken = jwt.sign(payload, secret_refresh_key, {
    expiresIn: "7d",
  });

  return { accessToken, refreshToken };
};
