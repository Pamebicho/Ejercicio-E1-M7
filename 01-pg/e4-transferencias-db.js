const { pool } = require("./db-connect");

async function realizarTransferencia(cuentaOrigenId, cuentaDestinoId, monto) {
  const client = await pool.connect(); // mismo client para TODO :contentReference[oaicite:16]{index=16}
  try {
    await client.query("BEGIN");

    // 1) restar al origen
    const restaSql =
      "UPDATE cuentas SET saldo = saldo - $1 WHERE id = $2 RETURNING saldo";
    const resResta = await client.query(restaSql, [monto, cuentaOrigenId]);

    // Si no existe la cuenta:
    if (resResta.rowCount === 0) {
      throw new Error(`Cuenta origen ${cuentaOrigenId} no existe`);
    }

    // 2) sumar al destino
    const sumaSql = "UPDATE cuentas SET saldo = saldo + $1 WHERE id = $2";
    const resSuma = await client.query(sumaSql, [monto, cuentaDestinoId]);

    if (resSuma.rowCount === 0) {
      throw new Error(`Cuenta destino ${cuentaDestinoId} no existe`);
    }

    await client.query("COMMIT");
    console.log(
      `✅ Transferencia exitosa: $${monto} de ${cuentaOrigenId} → ${cuentaDestinoId}`,
    );
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("❌ Transferencia fallida. Se revirtió la transacción.");
    console.error(err.message);
  } finally {
    client.release();
  }
}

async function main() {
  try {
    await realizarTransferencia(1, 2, 100.0); // éxito :contentReference[oaicite:17]{index=17}
    await realizarTransferencia(2, 1, 600.0); // saldo insuficiente por CHECK :contentReference[oaicite:18]{index=18}
  } finally {
    await pool.end();
  }
}

main();
