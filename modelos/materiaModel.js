const pool = require('../baseDatos/index');

const Materia = {
    // Leer todas las materias activas
    obtenerTodas: async () => {
        const [rows] = await pool.query('SELECT * FROM materias WHERE estado = 1');
        return rows;
    },

    // Leer una materia por su ID
    obtenerPorId: async (id) => {
        const [rows] = await pool.query('SELECT * FROM materias WHERE id = ? AND estado = 1', [id]);
        return rows[0];
    },

    // Crear una nueva materia
    crear: async (nombre_materia) => {
        const [result] = await pool.query('INSERT INTO materias (nombre_materia) VALUES (?)', [nombre_materia]);
        return result.insertId;
    },

    // Actualizar una materia
    actualizar: async (id, nombre_materia) => {
        const [result] = await pool.query('UPDATE materias SET nombre_materia = ? WHERE id = ?', [nombre_materia, id]);
        return result.affectedRows;
    },

    // Eliminar una materia (Borrado logico)
    eliminar: async (id) => {
        const [result] = await pool.query('UPDATE materias SET estado = 0 WHERE id = ?', [id]);
        return result.affectedRows;
    }
};

module.exports = Materia;