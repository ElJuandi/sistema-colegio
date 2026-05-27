// server.js (en la raíz del proyecto)
const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Carga las variables del archivo .env

const app = express();
const PORT = process.env.PORT || 3000;

// --- MIDDLEWARES ---
app.use(cors()); // Permite peticiones del frontend
app.use(express.json()); // Permite recibir datos en formato JSON
app.use(express.urlencoded({ extended: true })); // Permite recibir datos de formularios

// --- CARPETA PÚBLICA (Frontend) ---
// Esto hace que todo lo que esté en 'public' se sirva estáticamente
app.use(express.static('public'));

// --- RUTAS DEL BACKEND (Prueba) ---
app.get('/api/test', (req, res) => {
    res.json({ mensaje: '¡El backend está funcionando al 100%!' });
});

// --- IMPORTAR RUTAS ---
const materiaRoutes = require('./src/rutas/materiaRoutes');
const estudianteRoutes = require('./src/rutas/estudianteRoutes');
const profesorRoutes = require('./src/rutas/profesorRoutes');
const asignaturaRoutes = require('./src/rutas/asignaturaRoutes'); // NUEVA
const notaRoutes = require('./src/rutas/notaRoutes'); // NUEVA

// --- USAR RUTAS ---
app.use('/api/materias', materiaRoutes);
app.use('/api/estudiantes', estudianteRoutes);
app.use('/api/profesores', profesorRoutes);
app.use('/api/asignaturas', asignaturaRoutes); // NUEVA
app.use('/api/notas', notaRoutes); // NUEVA

app.listen(PORT, () => {
    console.log(` Servidor corriendo en http://localhost:${PORT}/frontend/index.html`);
});