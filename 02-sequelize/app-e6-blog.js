const { sequelize, probarConexion } = require("./database");
const { Usuario } = require("./models/Usuario");
const { Publicacion } = require("./models/Publicacion");

// Relaciones (Uno a Muchos)
Usuario.hasMany(Publicacion);
Publicacion.belongsTo(Usuario); // crea UsuarioId en Publicaciones :contentReference[oaicite:25]{index=25}

async function main() {
  await probarConexion();

  await sequelize.sync(); // crea tablas + FK :contentReference[oaicite:26]{index=26}

  const nuevoUsuario = await Usuario.create({
    nombre: "Carlos",
    email: "carlos@example.com",
  });

  // método creado por hasMany :contentReference[oaicite:27]{index=27}
  await nuevoUsuario.createPublicacion({
    titulo: "Mi primera publicación",
    contenido: "Este es el contenido de mi post, creado con Sequelize.",
  });

  const usuarioConPublicaciones = await Usuario.findByPk(nuevoUsuario.id, {
    include: Publicacion, // eager loading :contentReference[oaicite:28]{index=28}
  });

  console.log(JSON.stringify(usuarioConPublicaciones, null, 2));

  await sequelize.close();
}

main().catch(async (e) => {
  console.error("❌ Error E6:", e.message);
  await sequelize.close();
});
