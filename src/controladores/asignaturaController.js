const Asignatura = require('../modelos/asignaturaModel');

const asignaturaController = {
    listar: async (req, res) => {
        try {
            const asignaturas = await Asignatura.obtenerTodas();
            res.json(asignaturas);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener las asignaturas' });
        }
    },

    crear: async (req, res) => {
        try {
            const { id_materia, id_profesor, id_estudiante } = req.body;
            if (!id_materia || !id_profesor || !id_estudiante) {
                return res.status(400).json({ error: 'Faltan datos para crear la asignatura' });
            }
            
            const id = await Asignatura.crear(id_materia, id_profesor, id_estudiante);
            res.status(201).json({ id, mensaje: 'Asignatura creada correctamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al crear la asignatura. Verifica que los IDs existan.' });
        }
    },

    eliminar: async (req, res) => {
        try {
            const eliminadas = await Asignatura.eliminar(req.params.id);
            if (eliminadas === 0) return res.status(404).json({ error: 'Asignatura no encontrada' });
            res.json({ mensaje: 'Asignatura eliminada' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar. Puede que haya notas asociadas a esta asignatura.' });
        }
    }
};

module.exports = asignaturaController;