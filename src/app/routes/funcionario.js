const routes = require("express").Router()
const rotaEspecial = require("../controller/controllerEspecial")
routes.get("/palmeirasXflamengo", rotaEspecial)
//faça uma rota login para funcionarios

module.exports = routes