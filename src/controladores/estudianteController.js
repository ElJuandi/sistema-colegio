const Estudiante = require('../modelos/estudianteModel');

const estudianteController = {
    listar: async (req, res) => {
        try {
            const estudiantes = await Estudiante.obtenerTodos();
            res.json(estudiantes);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener los estudiantes' });
        }
    },

    obtenerUno: async (req, res) => {
        try {
            const estudiante = await Estudiante.obtenerPorId(req.params.id);
            if (!estudiante) return res.status(404).json({ error: 'Estudiante no encontrado' });
            res.json(estudiante);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener el estudiante' });
        }
    },

    crear: async (req, res) => {
        try {
            const { documento, nombre, apellido } = req.body;
            if (!documento || !nombre || !apellido) {
                return res.status(400).json({ error: 'Todos los campos son obligatorios' });
            }
            
            const id = await Estudiante.crear(documento, nombre, apellido);
            res.status(201).json({ id, documento, nombre, apellido, estado: 1, mensaje: 'Estudiante creado' });
        } catch (error) {
            // El codigo 1062 es de MySQL cuando hay un documento duplicado (UNIQUE)
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'Ya existe un estudiante con ese documento' });
            }
            res.status(500).json({ error: 'Error al crear el estudiante' });
        }
    },

    actualizar: async (req, res) => {
        try {
            const { documento, nombre, apellido } = req.body;
            const modificadas = await Estudiante.actualizar(req.params.id, documento, nombre, apellido);
            
            if (modificadas === 0) return res.status(404).json({ error: 'Estudiante no encontrado' });
            res.json({ mensaje: 'Estudiante actualizado exitosamente' });
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'El documento ya esta en uso por otro estudiante' });
            }
            res.status(500).json({ error: 'Error al actualizar el estudiante' });
        }
    },

    eliminar: async (req, res) => {
        try {
            const eliminadas = await Estudiante.eliminar(req.params.id);
            if (eliminadas === 0) return res.status(404).json({ error: 'Estudiante no encontrado' });
            res.json({ mensaje: 'Estudiante eliminado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar el estudiante' });
        }
    }
};

module.exports = estudianteController;