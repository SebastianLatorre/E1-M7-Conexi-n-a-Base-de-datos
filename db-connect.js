// Cargar variables de entorno
require('dotenv').config();

// Importar Pool desde pg
const { Pool } = require('pg');

// Configuración de la conexión
const pool = new Pool({
    host: process.env.PGHOST,
    port: process.env.PGPORT,
    database: process.env.PGDATABASE,
    user: process.env.PGUSER,
    password: process.env.PGPASSWORD,
});

// Verifica la conexión a la base de datos
async function verificarConexion() {
    let client;
    try {
        client = await pool.connect();
        console.log('Conexión exitosa a PostgreSQL');
    } catch (err) {
        console.error('Error al conectar a PostgreSQL:', err);
    } finally {
        if (client) client.release(); // Liberar el cliente después de usarlo
    }
}

// Ejecutar la verificación
verificarConexion();
