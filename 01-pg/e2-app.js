const { pool } = require("./db-connect");

async function obtenerUsuarios() {
  const sql = "SELECT * FROM usuarios ORDER BY id ASC";
  const result = await pool.query(sql);
  return result.rows;
}

async function obtenerUsuarioPorEmail(email) {
  const sql = "SELECT * FROM usuarios WHERE email = $1";
  const values = [email]; // <-- parametrizado (seguro)
  const result = await pool.query(sql, values);
  return result.rows; // puede venir [] si no existe
}

async function main() {
  try {
    const usuarios = await obtenerUsuarios();
    console.log(" Todos los usuarios:");
    console.table(usuarios);

    const emailOk = "ana.garcia@example.com";
    const encontrado = await obtenerUsuarioPorEmail(emailOk);
    console.log(`\n Buscar por email: ${emailOk}`);
    console.table(encontrado);

    const emailNo = "noexiste@email.com";
    const noEncontrado = await obtenerUsuarioPorEmail(emailNo);
    console.log(`\n Buscar por email: ${emailNo}`);
    console.table(noEncontrado);
  } catch (err) {
    console.error("❌ Error ejecutando consultas:", err.message);
  } finally {
    await pool.end(); // cerramos pool solo al final del script
  }
}

main();
