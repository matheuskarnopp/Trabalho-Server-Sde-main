const sequelize = require("../../config/database-config")
const defineProduto = require("../model/produto")
const Produto = defineProduto(sequelize)
module.exports = async (req, res) => {
    let categoria = new Set()
    
    const produtos = await Produto.findAll()
    produtos.forEach(produto => {
        categoria.add(produto.categoria)
    });
    console.log(categoria)
    const categoriaArr = Array.from(categoria)
    let produtosFiltrados = ""
    if (req.query.categoria) {
        cat = req.query.categoria
        produtosFiltrados = await Produto.findAll({
        where: {
            categoria: cat
        }
    })
    } else {
      produtosFiltrados = await Produto.findAll()  
    }
    
    console.log(produtosFiltrados)
    res.render("index", {categoriaArr, produtosFiltrados
    })
}