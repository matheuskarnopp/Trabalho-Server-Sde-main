const routes = require("express").Router()
const controllerProduto = require("../controller/controllerProduto")
routes.get("/listar", controllerProduto.getProduto)
routes.post("/adicionar", controllerProduto.registerProduto)
routes.get("/deletar/:id", controllerProduto.removeProdutos)
routes.get("/editar/:id", controllerProduto.updateProduto)



module.exports = routes



