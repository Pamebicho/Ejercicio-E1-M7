require("dotenv").config();
const { Sequelize } = require("sequelize");

if (!process.env.DATABASE_URL) {
  console.error("❌ Falta DATABASE_URL. Revisa tu archivo .env");
  process.exit(1);
}

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  logging: false,
});

async function probarConexion() {
  try {
    await sequelize.authenticate();
    console.log("✅ Sequelize: conexión OK");
  } catch (err) {
    console.error("❌ Sequelize: error de conexión:", err.message);
    throw err;
  }
}

module.exports = { sequelize, probarConexion };
