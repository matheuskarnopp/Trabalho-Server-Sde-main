const express = require("express");
const app = express();
const path = require("path");
const ejs = require("ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "../public")));

app.set("view engine", "ejs");
app.set("views",path.join(__dirname, "../app/views"))

// (async () => {
//   try {
//     
//     console.log("deu certo");
//   } catch (error) {
//     console.log("deu errado, de novo :(");
//   }
// })();

const routes = require("../app/routes");
const funcionario_routes = require("../app/routes/funcionario");
const produto_routes = require("../app/routes/produtos");
const usuario = require("../app/routes/usuario");

app.use("/", routes);
app.use("/funcionario", funcionario_routes);
app.use("/produtos", produto_routes);
app.use("/usuario", usuario);

module.exports = app;
