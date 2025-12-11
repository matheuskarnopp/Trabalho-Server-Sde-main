const routes = require("express").Router()
const controllerPedido = require("../controller/controllerPedido")

routes.get("/pedidos", controllerPedido.getPedido)
routes.get("/pedidos/adicionar", controllerPedido.registerPedido)
routes.post("/listar", controllerPedido.listar)
routes.post("/adicionar", controllerPedido.registerPedido)
routes.post("/deletar", controllerPedido.removePedido)


module.exports = routes