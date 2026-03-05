CREATE TABLE IF NOT EXISTS cuentas (
  id SERIAL PRIMARY KEY,
  titular VARCHAR(100) NOT NULL,
  saldo DECIMAL(10,2) CHECK (saldo >= 0)
);

-- Deja la tabla con 2 cuentas de ejemplo (limpio y repetible)
TRUNCATE TABLE cuentas RESTART IDENTITY;

INSERT INTO cuentas (titular, saldo) VALUES
('Juan Pérez', 1000.00),
('María López', 500.00);