const { pool } = require("./db-connect");

async function verificarConexion() {
  let client;
  try {
    client = await pool.connect();
    console.log("✅ Conexión exitosa a PostgreSQL");

    const r = await client.query("SELECT NOW() AS ahora;");
    console.log("🕒 Hora DB:", r.rows[0].ahora);
  } catch (err) {
    console.error("❌ Error al conectar a PostgreSQL");
    console.error(err);
  } finally {
    if (client) client.release();
    await pool.end();
  }
}

verificarConexion();
