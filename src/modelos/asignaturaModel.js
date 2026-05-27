const pool = require('../baseDatos/index');

const Asignatura = {
    // Usamos JOIN para traer los nombres reales y no solo los IDs
    obtenerTodas: async () => {
        const query = `
            SELECT a.id, m.nombre_materia, p.nombre AS profesor_nombre, p.apellido AS profesor_apellido, e.nombre AS estudiante_nombre, e.apellido AS estudiante_apellido
            FROM asignaturas a
            JOIN materias m ON a.id_materia = m.id
            JOIN profesores p ON a.id_profesor = p.id
            JOIN estudiantes e ON a.id_estudiante = e.id
        `;
        const [rows] = await pool.query(query);
        return rows;
    },

    crear: async (id_materia, id_profesor, id_estudiante) => {
        const [result] = await pool.query(
            'INSERT INTO asignaturas (id_materia, id_profesor, id_estudiante) VALUES (?, ?, ?)', 
            [id_materia, id_profesor, id_estudiante]
        );
        return result.insertId;
    },

    // En tablas pivote generalmente se hace borrado fisico (DELETE) porque no tienen historial propio
    eliminar: async (id) => {
        const [result] = await pool.query('DELETE FROM asignaturas WHERE id = ?', [id]);
        return result.affectedRows;
    }
};

module.exports = Asignatura;