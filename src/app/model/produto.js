const { DataTypes } = require("sequelize")

const ProdutoModel = {
    //To Do adicionar um atributo "imagem", para que ela apareça no front
    id:{type: DataTypes.INTEGER, autoIncrement:true, primaryKey:true},
    nome:{type: DataTypes.STRING, allowNull:true, unique:true},
    categoria:{type: DataTypes.STRING, allowNull:true},
    descricao:{type: DataTypes.STRING, allowNull:true},
    preco:{type:DataTypes.FLOAT, allowNull:true},

}
module.exports = (sequelize) => sequelize.define("produto", ProdutoModel)