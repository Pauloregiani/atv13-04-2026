import CategoryService from '../SERVICES/CategoryService.js'

class CategoryController {

async index(req, res) {
 try {
    const categorias = await CategoryService.getAllCategorias();
    return res.json(categorias);
} catch (error) {
    console.log(error);
    res.status(500).json({error: "erro ao buscar categoria"});
 }
}

async store(req,res) {
    try {
        const categoria = req.body;

        await CategoryService.criar(categoria);
        res.status(201).json({ message: "categoria cadastrada com sucesso"});
    } catch (error) {
        res.status(500).json({error: "erro ao criar categoria"})
 }
}
async update(req, res) {
    try {
        const {id} = req.params;
        const categoria = req.body;
        console.log(id, categoria)
        await CategoryService.updateCategorias(id, categoria);

        res.status(201).json({message:"categoria atualizada"});
    } catch (error) {
        res.json({ error: "erro ao atualizar a categoria"})
 }  
}


async destroy(req, res) {
        try {
            const id = req.params.id;
            await CategoryService.deleteCategoria(id);
            res.status(200).json({message: "categoria removida"})
        } catch (error) {
            res.json({message:"erro ao deletar"})
        }
    }
}
export default new CategoryController()