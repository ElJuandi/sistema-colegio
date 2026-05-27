const express = require('express');
const router = express.Router();
const notaController = require('../controladores/notaController');

router.get('/', notaController.listar);
router.post('/', notaController.crear);
router.put('/:id', notaController.actualizar);
router.delete('/:id', notaController.eliminar);

module.exports = router;