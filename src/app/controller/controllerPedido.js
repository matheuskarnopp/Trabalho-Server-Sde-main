const sequelize = require("../../config/database-config")
const definePedido = require("../model/produto")
const Produto = definePedido(sequelize)

//Create
exports.registerProduto = async(req, res) =>{
    //esse try e catch vai sumir quando estiver finalizado
    //eu so preciso deles aqui para saber se deu certo
    try {
        const {nome,categoria ,descricao, preco} = req.body
        console.log(req.body)
        const pedido = await Produto.create({
            nome,
            categoria,
            descricao,
            preco
        })
    res.status(201).json({
      success: true,
      produto: { id: pedido.id, descricao: pedido.descricao, preco: pedido.preco },

    });
        
    }catch(err){
        res.status(500).json({ success: false, error: err.message });
    }
}

//Read
exports.getPedido = async(req, res) =>{
    const pedido = await Produto.findAll()
    res.render("cardapio", pedido)
}

//Update
exports.updateProduto = async (req,res) => {
    //TO DO pedir para o professor Max me explicar essa funcão, ou eu mesmo explicar para ele
    //para ver se eu entendo
    const pedido = await Produto.findByPk(req.params.id)
    const {nome,categoria ,descricao, preco} = req.body
     await Produto.update(
        {
        nome: nome,
        categoria: categoria,
        descricao: descricao,
        preco: preco
        },{
            where: {
                id: produto.id
            }
        }  
    )
}
//Delete
exports.removePedidos = async (req, res) => {
    const pedido = await Produto.findByPk(req.params.id)
    try {
        if (produto) {
        await produto.destroy()
        console.log(`Produto com o id ${produto.id} deletado`)
        res.status(201).json({success: true, error:"Produto removido"})
    }
    else{
        console.log(`Não foi possivel pegar o produto com o id ${produto.id}`)
        res.status(404).json({success: false, error:"Produto não encontrado"})
    }
    } catch (error) {
        console.log(error.message)
        res.status(500).json({ success: false, error: error.message })
    }
    
}
