const express = require('express');
const router = express.Router();
const materiaController = require('../controladores/materiaController');

// Definir las rutas del CRUD
router.get('/', materiaController.listar);
router.get('/:id', materiaController.obtenerUna);
router.post('/', materiaController.crear);
router.put('/:id', materiaController.actualizar);
router.delete('/:id', materiaController.eliminar);

module.exports = router;