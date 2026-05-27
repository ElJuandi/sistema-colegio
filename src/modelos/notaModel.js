const pool = require('../baseDatos/index');

const Nota = {
    obtenerTodas: async () => {
        const query = `
            SELECT n.id, n.valor_nota, m.nombre_materia, e.nombre AS estudiante_nombre, e.apellido AS estudiante_apellido
            FROM notas n
            JOIN asignaturas a ON n.id_asignatura = a.id
            JOIN materias m ON a.id_materia = m.id
            JOIN estudiantes e ON a.id_estudiante = e.id
            WHERE n.estado = 1
        `;
        const [rows] = await pool.query(query);
        return rows;
    },

    crear: async (id_asignatura, valor_nota) => {
        const [result] = await pool.query(
            'INSERT INTO notas (id_asignatura, valor_nota) VALUES (?, ?)', 
            [id_asignatura, valor_nota]
        );
        return result.insertId;
    },

    actualizar: async (id, valor_nota) => {
        const [result] = await pool.query('UPDATE notas SET valor_nota = ? WHERE id = ?', [valor_nota, id]);
        return result.affectedRows;
    },

    eliminar: async (id) => {
        const [result] = await pool.query('UPDATE notas SET estado = 0 WHERE id = ?', [id]);
        return result.affectedRows;
    }
};

module.exports = Nota;