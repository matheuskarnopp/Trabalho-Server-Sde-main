const routes = require("express").Router();
const controllerCardapio = require("../controller/controllerCardapio")
routes.get("/cardapio", controllerCardapio)
//To do
//Faça as rotas que estiverem alinhadas com o cardápio, tipo, cardapio/carrinho, cardapio/pedido
//faça uma rota de login

module.exports = routes;