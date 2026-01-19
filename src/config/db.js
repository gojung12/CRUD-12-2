import mysql from "mysql2/promise";

export const sql = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "School_db",
});
