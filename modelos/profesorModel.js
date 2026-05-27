const pool = require('../baseDatos/index');

const Profesor = {
    obtenerTodos: async () => {
        const [rows] = await pool.query('SELECT * FROM profesores WHERE estado = 1');
        return rows;
    },
    obtenerPorId: async (id) => {
        const [rows] = await pool.query('SELECT * FROM profesores WHERE id = ? AND estado = 1', [id]);
        return rows[0];
    },
    crear: async (documento, nombre, apellido) => {
        const [result] = await pool.query(
            'INSERT INTO profesores (documento, nombre, apellido) VALUES (?, ?, ?)', 
            [documento, nombre, apellido]
        );
        return result.insertId;
    },
    actualizar: async (id, documento, nombre, apellido) => {
        const [result] = await pool.query(
            'UPDATE profesores SET documento = ?, nombre = ?, apellido = ? WHERE id = ?', 
            [documento, nombre, apellido, id]
        );
        return result.affectedRows;
    },
    eliminar: async (id) => {
        const [result] = await pool.query('UPDATE profesores SET estado = 0 WHERE id = ?', [id]);
        return result.affectedRows;
    }
};

module.exports = Profesor;