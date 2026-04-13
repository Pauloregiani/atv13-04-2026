import Categoria from "../models/CategoryModel.js"
import CategoriaRepository from "../repositories/CategoryRepository.js"
import ProductRepository from "../repositories/ProductRepository.js"

class CategoriaService{
    async getAllCategorias(){
        return await CategoriaRepository.listarTodas()
    }

    async criar(data){
        const categoria = new Categoria(data)

        return await CategoriaRepository.criar(categoria)
    }

    async updateCategorias(id, data){
        const categoria = new Categoria(data)

        return await CategoriaRepository.atualizar(id, categoria)
    }

    async desativar(id) {

        if(!id || isNaN(id)) {
            throw new Error("ID da categoria é obrigatório")
        }

        // Verificando se a categoria existe
        const categoria = CategoriaRepository.getById(id)
        
        if(!categoria) {
            throw new Error("Categoria não encontrada!")
        }
        
        // Desativando a categoria encontrada!
        await Categoria.updateStatus(id, 0);

        // Desativando produtos da categoria
        await ProdutoRepository.desativarPorCategoria(id)

        return { message: "Categoria e produtos desativados com sucesso!" }
    }

    async deleteCategoria(id) {
        const totalProdutos = await ProductRepository.countByCategorias(id);
        
        if (totalProdutos > 0) {
            throw new Error("Não é possivel excluir categoria com produtos vinculados")
        }

        console.log(totalProdutos)

        console.log(id)

        return await CategoriaRepository.deletarCategoria(id);
    }
}

export default new CategoriaService();

// async getById(id) {
//     const [rows] = await pool.query('SELECT * FROM produtos WHERE id = ?', [id]);
//     return rows[0];
// }

// async updateStatus(id, status) {
//     const [rows] = await pool.query('UPDATE categorias SET status = ? Where id = ?', [status, id]);
//     return rows;
// }

// async listarTodas() {
//     const pool = await sql.connect(config);
//     const resultado = await pool.request().query("SELECT * FROM categorias");
//     return resultado.recordset;
// }

// async criar(nome, descricao) {
//     const pool = await sql.connect(config);
//     await pool.request()
//     .input('nome', sql.VarChar, nome)
//     .input('descricao', sql.VarChar, descricao)
//     .query("INSERT INTO categorias (nome, descricao) VALUES (@nome, @descricao)");

// }
