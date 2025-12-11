const routes = require("express").Router()
const controllerUsuario = require("../controller/controllerUsuario")
routes.get("/listar", controllerUsuario.getUsuario)
routes.post("/adicionar", controllerUsuario.registerUsuario)
routes.get("/deletar/:id", controllerUsuario.removeUsuario)
routes.get("/editar/:id", controllerUsuario.updateUsuario)

module.exports = routes