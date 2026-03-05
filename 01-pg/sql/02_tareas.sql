CREATE TABLE IF NOT EXISTS tareas (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(255) NOT NULL,
  descripcion TEXT,
  completada BOOLEAN DEFAULT FALSE
);

INSERT INTO tareas (titulo, descripcion) VALUES
('Aprender Node.js', 'Completar los ejercicios de la guía.')
ON CONFLICT DO NOTHING;