const sequelize = require("../../config/database-config")
const defineUsuario = require("../model/usuario")
const Usuario = defineUsuario(sequelize)

exports.registerUsuario = async(req, res) =>{
        const {firstName ,lastName, email, password} = req.body
        console.log(req.body)
        const usuario = await Usuario.create({
            firstName,
            lastName,
            email,
            password,
        })
}

exports.getUsuario = async (req, res) => {
    const usuario = await Usuario.findByPK(req.params)
    res.render("usuario", usuario)
}

exports.updateUsuario = async (req,res) => {
    const usuario = await Usuario.findByPk(req.params.id)
    const {firstName ,lastName, email, password} = req.body
     await usuario.update(
        {
            firstName: firstName,
            lastName: lastName,
            email: email,
            password: password
        },{
            where: {
                id: usuario.id
            }
        }  
    )
}

exports.removeUsuario = async (req, res) => {
    const usuario = await Usuario.findByPk(req.params.id)
    try {
        if (usuario) {
        await usuario.destroy()
        console.log(`Usuario com o id ${usuario.id} deletado`)
        res.status(201).json({success: true, error:"usuario removido"})
    }
    else{
        console.log(`Não foi possivel pegar o usuario com o id ${usuario.id}`)
        res.status(404).json({success: false, error:"usuario não encontrado"})
    }
    } catch (error) {
        console.log(error.message)
        res.status(500).json({ success: false, error: error.message })
    }
    
}