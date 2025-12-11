const { DataTypes } = require("sequelize")

const  UserModel = {
    id:{ type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
    firstName: {type: DataTypes.STRING, allowNull: true },
    lastName: {type: DataTypes.STRING, allowNull:true},
    email: {type: DataTypes.STRING, allowNull: true, unique:true},
    password: {type: DataTypes.STRING, allowNull:true}
}

module.exports = (sequelize) => sequelize.define('usuario', UserModel);