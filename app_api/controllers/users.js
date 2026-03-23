// Controladores para la REST API - colección users


const mongoose = require('mongoose');
const users = mongoose.model('user'); 

const usersCreate = (req, res) => {
    users
        .create({
            nombre: req.body.nombre,
            apellido: req.body.apellido,
            identificacion: req.body.identificacion,
            direccion: req.body.direccion,
            telefono: req.body.telefono,
            edad: req.body.edad,
            materias: {
                tipo: req.body.tipo,
                nombres: req.body.nombres
            }
        })
        .then((objetoUsuario) => {
            res.status(201).json(objetoUsuario);
        })
        .catch((err) => {
            res.status(500).json(err);
            console.log('Error al crear el usuario');
        });
};


const usersList = (req, res) => {
    users
        .find()
        .exec()
        .then((objetoUsuarios) => {
            if (!objetoUsuarios || objetoUsuarios.length === 0) {
                console.log('No se encontraron usuarios');
                return res.status(404).json({
                    status: 'error',
                    message: 'No se encontraron usuarios'
                });
            }

            res.status(200).json(objetoUsuarios);
        })
        .catch((err) => {
            res.status(500).json(err);
            console.log('Error al listar los usuarios');
        });
};


const usersFindName = (req, res) => {
    const identificacion = Number(req.params.identificacion);

    users
        .find({ identificacion: identificacion })
        .exec()
        .then((objetoUsuarios) => {
            if (!objetoUsuarios || objetoUsuarios.length === 0) {
                console.log('No se encontraron usuarios con identificación: ' + identificacion);
                return res.status(404).json({
                    status: 'error',
                    message: 'No se encontraron usuarios'
                });
            }

            res.status(200).json(objetoUsuarios);
        })
        .catch((err) => {
            res.status(500).json(err);
            console.log('Error al buscar usuarios por identificación');
        });
};


const usersRead = (req, res) => {
    users
        .findById(req.params.userId)
        .exec()
        .then((objetoUsuario) => {
            res.status(200).json(objetoUsuario);
        })
        .catch((err) => {
            res.status(500).json(err);
            console.log('Error al buscar el usuario con Id: ' + req.params.userId);
        });
};


const usersUpdate = (req, res) => {
    users
        .findById(req.params.userId)
        .exec()
        .then((objetoUsuario) => {
            if (!objetoUsuario) {
                console.log('No se encontró el usuario con Id: ' + req.params.userId);
                return res.status(404).json({
                    status: 'error',
                    message: 'No se encontró el usuario con Id: ' + req.params.userId
                });
            } else {
                objetoUsuario.nombre = req.body.nombre;
                objetoUsuario.apellido = req.body.apellido;
                objetoUsuario.identificacion = req.body.identificacion;
                objetoUsuario.direccion = req.body.direccion;
                objetoUsuario.telefono = req.body.telefono;
                objetoUsuario.edad = req.body.edad;
                objetoUsuario.materias.tipo = req.body.tipo;
                objetoUsuario.materias.nombres = req.body.nombres;

                objetoUsuario
                    .save()
                    .then((users) => {
                        res.status(200).json(users);
                    })
                    .catch((err) => {
                        res.status(500).json(err);
                        console.log('Error al actualizar el usuario con Id: ' + req.params.userId);
                    });
            }
        })
        .catch((err) => {
            res.status(500).json(err);
            console.log('Error al actualizar el usuario con Id: ' + req.params.userId);
        });
};


const usersDelete = (req, res) => {
    users
        .findByIdAndDelete(req.params.userId)
        .exec()
        .then((objetoUsuario) => {
            if (!objetoUsuario) {
                console.log('No se encontró el usuario con Id: ' + req.params.userId);
                return res.status(404).json({
                    status: 'error',
                    message: 'No se encontró el usuario con Id: ' + req.params.userId
                });
            } else {
                res.status(204).json(null);
            }
        })
        .catch((err) => {
            res.status(500).json(err);
            console.log('Error al eliminar el usuario con Id: ' + req.params.userId);
        });
};

module.exports = {
    usersCreate,
    usersList,
    usersFindName,
    usersRead,
    usersUpdate,
    usersDelete
};