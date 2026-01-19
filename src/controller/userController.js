import { sql } from "../config/db.js";

export const getAllUsers = async (req, res) => {
  const [result] = await sql.query("SELECT * FROM students");
  res.status(200).json({
    message: "berhasil",
    studentData: result,
  });
};

export const getUserById = async (req, res) => {
  const [result] = await sql.query("SELECT * FROM students WHERE id=?", [
    req.params.id,
  ]);

  if (result.length === 0) {
    return res.status(404).json({
      message: "mahasiswa tidak ditemukan",
    });
  }
  res.status(200).json({
    message: "berhasil",
    studentData: result,
  });
};

export const createUser = async (req, res) => {
  const { name, kelas, major } = req.body;
  if (!name || !kelas || !major) {
    return res.status(400).json({
      message: "data tidak sesuai",
    });
  }

  const query = await sql.query(
    "INSERT INTO students(name, class, major) VALUES (?,?,?)",
    [name, kelas, major]
  );
  res.status(200).json({
    message: "berhasil",
  });
};

export const updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, kelas, major } = req.body;
  if (!id || !name || !kelas || !major) {
    return res.status(400).json({
      message: "data tidak sesuai",
    });
  }

  const query = await sql.query(
    "UPDATE students SET name=?, class=?, major=? WHERE id=?",
    [name, kelas, major, id]
  );
  res.status(200).json({
    message: "data berhasil dirubah",
  });
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  let query = "DELETE FROM students WHERE id=?";
  let params = [id];
  const [result] = await sql.query(query, params);

  if (result.affectedRows === 0) {
    return res.status(404).json({
      message: "data tidak ada",
    });
  }

  res.json({
    message: "data berhasil dihapus",
  });
};
