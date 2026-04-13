import ProdutosServices from '../SERVICES/ProductService.js';

class ProdutoController {
    async index(req, res, next) {
        try {
        const Produto = await ProdutosServices.listar(req.body);    
        res.json(Produto);
        } catch (error) {
            next(error); 
        }
    }
    
    async store(req, res, next) {
        try {
            await ProdutosServices.criarProduto(req.body);
            res.status(201).json({ message: "Produto cadastrado com sucesso!" });
        }catch (error) {
            next(error)
        }
    }

    async update (req, res) {
        try {
        const { id } = req.params
        await ProdutosServices.atualizar(id, req.body);
        res.status(201).json({ menssage: "Produto atualizado com sucesso!" })
    } catch (erro) {
        res.json({ error: "Erro ao atualizar produto!" })
    }
    }

    async destroy(req, res) {
        try {
     const { id } = req.params

     await ProdutosServices.deletar(id)
     res.status(201).json({ message: "Produto removido com sucesso! "})
    } catch (error) {
    next (error)
    }
    }
}



export default new ProdutoController();
