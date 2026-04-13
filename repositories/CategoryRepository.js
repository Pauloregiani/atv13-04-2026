import pool from "../database/connection.js";

class CategoryRepository {
  async getById(id) {
    const [rows] = await pool.query("SELECT * FROM categorias WHERE id = ?", [
      id,
    ]);
    return rows[0];
  }

  async updateStatus(id, status) {
    const [rows] = await pool.query(
      "UPDATE categorias SET status = ? Where id = ?",
      [status, id],
    );
    return rows;
  }

  async listarTodas() {
    const [rows] = await pool.query("SELECT * FROM categorias");
    return rows;
  }

  async criar(categoria) {
    const [result] = await pool.query(
      "INSERT INTO categorias (nome, descricao, status) VALUES (?, ?, ?)",
      [categoria.nome, categoria.descricao, categoria.status],
    );
    return result.insertId;
  }

  async atualizar(id, categoria) {
    const [result] = await pool.query(
      `UPDATE categorias SET
        nome = ?,
        descricao = ?,
        status = ?
        WHERE id = ?`,
      [categoria.nome, categoria.descricao, categoria.status, id],
    );
    return result;
  }

  async deletarCategoria(id){
     const [result] = await pool.query(`DELETE FROM categorias WHERE id = ?`, [id])

return result.affectedRows;
  }
}

export default new CategoryRepository();
