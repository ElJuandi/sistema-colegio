const express = require('express');
const router = express.Router();
const profesorController = require('../controladores/profesorController');

router.get('/', profesorController.listar);
router.get('/:id', profesorController.obtenerUno);
router.post('/', profesorController.crear);
router.put('/:id', profesorController.actualizar);
router.delete('/:id', profesorController.eliminar);

module.exports = router;