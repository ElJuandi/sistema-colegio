const express = require('express');
const router = express.Router();
const estudianteController = require('../controladores/estudianteController');

router.get('/', estudianteController.listar);
router.get('/:id', estudianteController.obtenerUno);
router.post('/', estudianteController.crear);
router.put('/:id', estudianteController.actualizar);
router.delete('/:id', estudianteController.eliminar);

module.exports = router;