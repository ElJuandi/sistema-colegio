const express = require('express');
const router = express.Router();
const asignaturaController = require('../controladores/asignaturaController');

router.get('/', asignaturaController.listar);
router.post('/', asignaturaController.crear);
router.delete('/:id', asignaturaController.eliminar);

module.exports = router;