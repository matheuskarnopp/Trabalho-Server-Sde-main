const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "cafeteria",
  "root",
  "",
  {
  host:"localhost",
  dialect: "mysql",
  // storage: path.join(__dirname, "../databases/data2.db"),
});


const defineUser = require("../app/model/usuario");
const Usuario = defineUser(sequelize);
const defineProduto = require("../app/model/produto");
const Produto = defineProduto(sequelize);




(async () => {
    try {
    const syncProduto = require("../app/model/produto");
    const syncUsuario = require("../app/model/usuario");

    const produto = syncProduto(sequelize);
    const usuario = syncUsuario(sequelize);

    // o force:false é só para que ele não apage todas os dados da tabela quando ele reiniciar
    await sequelize.sync({force:false})
    console.log("finalmente deu")
    } catch (error) {
        console.log("deu errado, de novo :(")
    }
    
})()


// sequelize.sync();

module.exports = sequelize;
