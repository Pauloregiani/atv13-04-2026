import Produto from "../models/ProductModel.js"
import ProdutoRepository from "../repositories/ProductRepository.js";
import Categoria from "../models/CategoryModel.js";
import { validarCamposObrigatorios, validarPreco, validarEstoque } from "../validators/product.validator.js"
import CategoryRepository from "../repositories/CategoryRepository.js";

class ProdutoService{
    async listar() {
        return await ProdutoRepository.getAllProducts();
    }
    
    async criarProduto(data) {
        validarCamposObrigatorios(data)
        validarPreco(data)
        validarEstoque(data)

        // getById (idCorreto)
        // Vai me retornar todas as informações da categoria!
        let categoria = await CategoryRepository.getById(data.categoria_id);

        if(!categoria) {
            throw new Error("Categoria não existe!")
        }

        if (categoria.status === 0) {
            throw new Error("Não é possivel cadastrar produto em categoria desativada!")
        }

        if (data.destaque) {
            const totalDestaque = await ProdutoRepository.contDestaques();

        if (totalDestaque >= 5) {
            throw new Error("Limite de produtos em destaque foi atingido!")
        }
        }

        // Model -> Cuida da estrutura dos dados
        const produto = new Produto(data);

        // Repository -> Cuida do banco (INSERT, UPDATE, SELECT)
        return await ProdutoRepository.createProduct(data);
    }

    async atualizar(id, data) {
        if (!id) {
            throw new Error("ID do Produto é obrigatório")
        }

        const produtoAtual = await ProdutoRepository.getById(id);

        if (!produtoAtual) {
            throw new Error("Produto não encontrado!")
        }

        if (data.categoria_id) {
            const categoria = await CategoryRepository.getById(data.categoria_id)

        if (!categoria || categoria.status === 0) {
            throw new Error("Categoria inválida ou desativada!")
        }
        }

        validarCamposObrigatorios(data);
        validarPreco(data);
        validarEstoque(data);

        if (data.destaque && !produtoAtual.destaque) {
            const totalDestaque = await ProdutoRepository.contDestaques();

         if (totalDestaque >= 5) {
            throw new Error("Limite de produtos em destaque foi atingido!")
        } 
    }

        // Model -> Cuida da estrutura dos dados
        const produto = new Produto(data);

        // Repository -> Cuida do banco (INSERT, UPDATE, SELECT)
        return await ProdutoRepository.updatdProduct(id, produto);
    }

    async deletar(id) {
        if (!id) {
            throw new Error("ID do Produto é obrigatório")
        }

        return await ProdutoRepository.deleteProduct(id)
    }
}

export default new ProdutoService();
