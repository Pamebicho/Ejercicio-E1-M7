const { sequelize, probarConexion } = require("./database");
const { Producto } = require("./models/Producto");

async function main() {
  await probarConexion();

  await sequelize.sync(); // crea tabla si no existe :contentReference[oaicite:23]{index=23}

  const p1 = await Producto.create({ nombre: "Laptop", precio: 1200.5 });
  const p2 = await Producto.create({ nombre: "Mouse", precio: 15.99 });
  console.log("✅ Creados:", p1.toJSON(), p2.toJSON());

  const todos = await Producto.findAll();
  console.log(
    "✅ Todos los productos:",
    todos.map((p) => p.toJSON()),
  );

  const porId = await Producto.findByPk(p1.id);
  console.log("✅ Producto por ID:", porId?.toJSON());

  await Producto.update({ precio: 1150.0 }, { where: { id: p1.id } });
  const actualizado = await Producto.findByPk(p1.id);
  console.log("✅ Actualizado:", actualizado?.toJSON());

  await Producto.destroy({ where: { id: p2.id } });
  console.log("✅ Eliminado producto con ID:", p2.id);

  await sequelize.close();
}

main().catch(async (e) => {
  console.error("❌ Error E5:", e.message);
  await sequelize.close();
});
