const User = require('../models/user.model');

// obtener usuarios
const getAllUsers = async (req, res) => {
    try{
        const users = await User.find({});
        res.status(200).json(users);
    }
    catch (error){
        res.status(500).json({message: 'error al obtener usuarios', error});
    }
}

const createUser = async (req, res) => {
    try { 
        const userData = req.body;
        const nuevoUsuario = await User.create(userData);
    }
    catch (error) {
        res.status(500).json({message:'error al crear usuario', error});
    }
}

const deleteUser = async (req, res) => {
    try {
        const {id} = req.params;
        const usuario = await User.find({_id: id});
        if (!usuario) {
            return res.status(404).json({message: 'usuario no encontrado'});
        }
        const usuarioEliminado = await User.deleteOne({_id: id});
        res.status(200).json({message: 'usuario eliminado correctamente', usuarioEliminado});
    }
    catch (error) {
        res.status(500).json({message: 'error al eliminar usuario', error});
    }
}

const updateUser = async (req, res) => {
    try {
        const {id} = req.params;
        const {data} = req.body;
        const usuario = await User.find({_id: id});
        if (!usuario) {
            return res.status(404).json({message: 'usuario no encontrado'});
        }
        const usuarioActualizado = await User.findByIdAndUpdate(id, data);
        res.status(200).json({message: 'usuario actualizado correctamente', usuarioActualizado});
    }
    catch (error) {
        res.status(500).json({message: 'error al actualizar usuario', error});
    }
}

module.exports = {
    getAllUsers,
    createUser,
    updateUser,
    deleteUser
};