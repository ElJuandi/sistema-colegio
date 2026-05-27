const Nota = require('../modelos/notaModel');

const notaController = {
    listar: async (req, res) => {
        try {
            const notas = await Nota.obtenerTodas();
            res.json(notas);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener las notas' });
        }
    },

    crear: async (req, res) => {
        try {
            const { id_asignatura, valor_nota } = req.body;
            if (!id_asignatura || valor_nota === undefined) {
                return res.status(400).json({ error: 'Faltan datos para registrar la nota' });
            }
            
            const id = await Nota.crear(id_asignatura, valor_nota);
            res.status(201).json({ id, mensaje: 'Nota registrada correctamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al registrar la nota' });
        }
    },

    actualizar: async (req, res) => {
        try {
            const { valor_nota } = req.body;
            const modificadas = await Nota.actualizar(req.params.id, valor_nota);
            if (modificadas === 0) return res.status(404).json({ error: 'Nota no encontrada' });
            res.json({ mensaje: 'Nota actualizada' });
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar la nota' });
        }
    },

    eliminar: async (req, res) => {
        try {
            const eliminadas = await Nota.eliminar(req.params.id);
            if (eliminadas === 0) return res.status(404).json({ error: 'Nota no encontrada' });
            res.json({ mensaje: 'Nota eliminada exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar la nota' });
        }
    }
};

module.exports = notaController;