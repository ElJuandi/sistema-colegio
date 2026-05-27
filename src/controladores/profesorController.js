const Profesor = require('../modelos/profesorModel');

const profesorController = {
    listar: async (req, res) => {
        try {
            const profesores = await Profesor.obtenerTodos();
            res.json(profesores);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener los profesores' });
        }
    },
    obtenerUno: async (req, res) => {
        try {
            const profesor = await Profesor.obtenerPorId(req.params.id);
            if (!profesor) return res.status(404).json({ error: 'Profesor no encontrado' });
            res.json(profesor);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener el profesor' });
        }
    },
    crear: async (req, res) => {
        try {
            const { documento, nombre, apellido } = req.body;
            if (!documento || !nombre || !apellido) return res.status(400).json({ error: 'Todos los campos son obligatorios' });
            
            const id = await Profesor.crear(documento, nombre, apellido);
            res.status(201).json({ id, documento, nombre, apellido, estado: 1, mensaje: 'Profesor creado' });
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'Ya existe un profesor con ese documento' });
            res.status(500).json({ error: 'Error al crear el profesor' });
        }
    },
    actualizar: async (req, res) => {
        try {
            const { documento, nombre, apellido } = req.body;
            const modificadas = await Profesor.actualizar(req.params.id, documento, nombre, apellido);
            if (modificadas === 0) return res.status(404).json({ error: 'Profesor no encontrado' });
            res.json({ mensaje: 'Profesor actualizado' });
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'Documento en uso' });
            res.status(500).json({ error: 'Error al actualizar' });
        }
    },
    eliminar: async (req, res) => {
        try {
            const eliminadas = await Profesor.eliminar(req.params.id);
            if (eliminadas === 0) return res.status(404).json({ error: 'Profesor no encontrado' });
            res.json({ mensaje: 'Profesor eliminado' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar' });
        }
    }
};

module.exports = profesorController;