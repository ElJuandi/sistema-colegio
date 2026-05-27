const mysql = require('mysql2/promise');
require('dotenv').config();

// Creamos un pool de conexiones en lugar de una sola conexion
// Esto es mejor para el rendimiento cuando hay multiples peticiones
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Funcion autoejecutable solo para probar que la conexion funciona al arrancar
(async () => {
    try {
        const connection = await pool.getConnection();
        console.log('Conexion a la base de datos MySQL establecida con exito.');
        connection.release();
    } catch (error) {
        console.error('Error al conectar con la base de datos:', error.message);
    }
})();

module.exports = pool;