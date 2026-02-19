import { Pool } from "pg";

export const pool = new Pool({
  database: "auth-comlete",
  user: "postgres",
  host: "localhost",
  port: 5432,
  password: "0809",
});

pool.connect().then(() => {
  console.log("Connected to db");
});
