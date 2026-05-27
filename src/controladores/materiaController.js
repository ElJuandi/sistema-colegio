const Materia = require('../modelos/materiaModel');

const materiaController = {
    listar: async (req, res) => {
        try {
            const materias = await Materia.obtenerTodas();
            res.json(materias);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener las materias' });
        }
    },

    obtenerUna: async (req, res) => {
        try {
            const materia = await Materia.obtenerPorId(req.params.id);
            if (!materia) return res.status(404).json({ error: 'Materia no encontrada' });
            res.json(materia);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener la materia' });
        }
    },

    crear: async (req, res) => {
        try {
            const { nombre_materia } = req.body;
            if (!nombre_materia) return res.status(400).json({ error: 'El nombre de la materia es obligatorio' });
            
            const id = await Materia.crear(nombre_materia);
            res.status(201).json({ id, nombre_materia, estado: 1, mensaje: 'Materia creada exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al crear la materia' });
        }
    },

    actualizar: async (req, res) => {
        try {
            const { nombre_materia } = req.body;
            const modificadas = await Materia.actualizar(req.params.id, nombre_materia);
            
            if (modificadas === 0) return res.status(404).json({ error: 'Materia no encontrada' });
            res.json({ mensaje: 'Materia actualizada exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar la materia' });
        }
    },

    eliminar: async (req, res) => {
        try {
            const eliminadas = await Materia.eliminar(req.params.id);
            if (eliminadas === 0) return res.status(404).json({ error: 'Materia no encontrada' });
            res.json({ mensaje: 'Materia eliminada exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar la materia' });
        }
    }
};

module.exports = materiaController;