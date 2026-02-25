require("dotenv").config();
const { Pool } = require("pg");

// Verifica que exista la variable de entorno
if (!process.env.DATABASE_URL) {
  console.error("❌ Falta la variable DATABASE_URL en el archivo .env");
  process.exit(1);
}

// Configuración del pool usando connectionString
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function verificarConexion() {
  let client;

  try {
    // Intentar conexión
    client = await pool.connect();
    console.log("✅ Conexión exitosa a PostgreSQL");

    // Consulta de prueba opcional
    const result = await client.query("SELECT NOW() AS ahora;");
    console.log("🕒 Hora del servidor:", result.rows[0].ahora);
  } catch (err) {
    console.error("❌ Error al conectar a PostgreSQL");
    console.error(err);
  } finally {
    // Liberar cliente si fue obtenido
    if (client) client.release();

    // Cerrar el pool
    await pool.end();
  }
}

// Ejecutar verificación
verificarConexion();
