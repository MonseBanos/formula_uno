const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db');
const formulaunoRoutes = require('./routes/formulaunoRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Probar conexión a MySQL
db.getConnection()
    .then(connection => {
        console.log('✅ ¡Semáforo en verde! Conectado a la base de datos.');
        connection.release();
    })
    .catch(error => {
        console.error('❌ Error conectando a la DB:', error.message);
    });

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API Fórmula 1 funcionando correctamente',
        rutas: [
            '/pilotos',
            '/escuderias',
            '/carreras',
            '/carreras/:id/resultados'
        ]
    });
});

// Rutas principales
app.use('/', formulaunoRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log('==================================================');
    console.log('🏎️ F1 BACKEND - ¡Semáforo en verde!');
    console.log(`🚀 Servidor corriendo en: http://localhost:${PORT}`);
    console.log('==================================================');
});