const express = require('express');
const router = express.Router();
const usersRouter = require('./users');

router.get('/', function(req, res) {
  res.render('index', {
    title: 'Examen No. 1',
    materia: 'Desarrollo web 3',
    examen: 'Examen de medio semestre',
    mensaje: 'Seleccione una opción del menú'
  });
});

router.use('/', usersRouter);

module.exports = router;