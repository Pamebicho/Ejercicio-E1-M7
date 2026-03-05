const { pool } = require("./db-connect");

async function insertarTarea(titulo, descripcion) {
  const consulta = "INSERT INTO tareas (titulo, descripcion) VALUES ($1, $2)";
  const valores = [titulo, descripcion];

  try {
    const resultado = await pool.query(consulta, valores);
    console.log(
      `✅ Tarea "${titulo}" insertada con éxito. Filas afectadas: ${resultado.rowCount}`,
    );
  } catch (err) {
    console.error("❌ Error en insertarTarea:", err.message);
  }
}

async function actualizarTarea(id, nuevoTitulo, nuevaDescripcion) {
  const consulta =
    "UPDATE tareas SET titulo = $1, descripcion = $2 WHERE id = $3";
  const valores = [nuevoTitulo, nuevaDescripcion, id];

  try {
    const resultado = await pool.query(consulta, valores);
    console.log(
      `✅ Tarea con ID ${id} actualizada. Filas afectadas: ${resultado.rowCount}`,
    );
  } catch (err) {
    console.error("❌ Error en actualizarTarea:", err.message);
  }
}

async function eliminarTarea(id) {
  const consulta = "DELETE FROM tareas WHERE id = $1";
  const valores = [id];

  try {
    const resultado = await pool.query(consulta, valores);
    console.log(
      `✅ Tarea con ID ${id} eliminada. Filas afectadas: ${resultado.rowCount}`,
    );
  } catch (err) {
    console.error("❌ Error en eliminarTarea:", err.message);
  }
}

async function main() {
  try {
    await insertarTarea("Nueva Tarea", "Descripción de la nueva tarea.");
    await actualizarTarea(
      1,
      "Aprender PostgreSQL",
      "Completar todos los ejercicios de la guía de base de datos.",
    );
    await eliminarTarea(2);
  } finally {
    await pool.end();
  }
}

main();
