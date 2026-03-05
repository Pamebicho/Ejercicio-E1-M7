# Módulo 7 – Integración Node.js y PostgreSQL

![Node](https://img.shields.io/badge/Node.js-18+-green)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue)
![Sequelize](https://img.shields.io/badge/ORM-Sequelize-purple)
![License](https://img.shields.io/badge/license-Educational-lightgrey)

Proyecto desarrollado para el **Módulo 7 del Bootcamp**.

El objetivo de este módulo es aprender a conectar aplicaciones **Node.js** con bases de datos **PostgreSQL**, ejecutar consultas seguras, manejar transacciones y utilizar un ORM como **Sequelize**.

---

# Tecnologías utilizadas

- Node.js
- PostgreSQL
- pg (driver oficial de PostgreSQL para Node)
- Sequelize (ORM)
- dotenv

---

# Objetivos del proyecto

Este proyecto demuestra:

- Conexión de Node.js con PostgreSQL
- Uso del **Pool de conexiones**
- Ejecución de consultas SQL seguras
- Operaciones CRUD
- Manejo de **transacciones**
- Uso de **Sequelize**
- Relaciones entre modelos

---

# Estructura del proyecto

M7-node-postgres
│
├─ 01-pg
│ ├─ db-connect.js
│ ├─ e1-test-connection.js
│ ├─ e2-app.js
│ ├─ e3-tareas-db.js
│ └─ e4-transferencias-db.js
│
├─ 02-sequelize
│ ├─ database.js
│ ├─ app-e5-productos.js
│ ├─ app-e6-blog.js
│ └─ models
│ ├─ Producto.js
│ ├─ Usuario.js
│ └─ Publicacion.js
│
├─ .env.example
├─ package.json
└─ README.md

El proyecto se divide en dos secciones:

### 1️⃣ SQL directo con pg

Carpeta:

01-pg

Aquí se utilizan consultas SQL manuales.

### 2️⃣ ORM con Sequelize

Carpeta:

02-sequelize

Aquí se utiliza Sequelize para mapear modelos.

---

# Configuración del proyecto

## 1 Clonar repositorio

git clone <url-del-repositorio>
cd M7-node-postgres

---

## 2 Instalar dependencias

npm install

---

## 3 Crear archivo .env

Crear un archivo `.env` basado en `.env.example`:

DATABASE_URL=postgresql://usuario:password@localhost:5432/bootcamp_node

⚠ **Nunca subir el archivo `.env` al repositorio.**

---

# Configuración de base de datos

Crear base de datos en PostgreSQL:

bootcamp_node

Tablas utilizadas en los ejercicios:

### Tabla usuarios

```sql
CREATE TABLE usuarios (
id SERIAL PRIMARY KEY,
nombre VARCHAR(100),
email VARCHAR(100) UNIQUE NOT NULL
);
Tabla tareas
CREATE TABLE tareas (
id SERIAL PRIMARY KEY,
titulo VARCHAR(255) NOT NULL,
descripcion TEXT,
completada BOOLEAN DEFAULT FALSE
);
Tabla cuentas
CREATE TABLE cuentas (
id SERIAL PRIMARY KEY,
titular VARCHAR(100),
saldo DECIMAL(10,2) CHECK (saldo >= 0)
);
Ejercicios implementados
E1 – Conexión a PostgreSQL

Archivo:

01-pg/e1-test-connection.js

Verifica la conexión utilizando el Pool de pg.

Consulta de prueba:

SELECT NOW()

Ejecutar:

npm run e1

Ejemplo de salida:

Conexión exitosa a PostgreSQL
Hora DB: 2026-03-05T02:00:00
E2 – Lectura de datos

Archivo:

01-pg/e2-app.js

Consultas implementadas:

Obtener todos los usuarios
SELECT * FROM usuarios
Buscar usuario por email
SELECT * FROM usuarios WHERE email = $1

El uso de $1 permite ejecutar consultas parametrizadas, evitando ataques de SQL Injection.

Ejecutar:

npm run e2
E3 – CRUD de tareas

Archivo:

01-pg/e3-tareas-db.js

Operaciones implementadas:

Insertar tarea

Actualizar tarea

Eliminar tarea

Ejemplo de consulta:

INSERT INTO tareas (titulo, descripcion)
VALUES ($1, $2)

Se utiliza rowCount para validar el número de filas afectadas.

Ejecutar:

npm run e3
E4 – Transacciones

Archivo:

01-pg/e4-transferencias-db.js

Simula una transferencia bancaria entre cuentas.

Flujo de la transacción:

BEGIN

Descontar saldo cuenta origen

Aumentar saldo cuenta destino

COMMIT

Si ocurre un error:

ROLLBACK

Esto garantiza la integridad de los datos.

Ejecutar:

npm run e4
E5 – Sequelize CRUD

Archivo:

02-sequelize/app-e5-productos.js

Se implementa CRUD usando Sequelize.

Operaciones:

create

findAll

findByPk

update

destroy

Ejecutar:

npm run e5
E6 – Relaciones con Sequelize

Archivo:

02-sequelize/app-e6-blog.js

Se implementa una relación:

Usuario hasMany Publicacion
Publicacion belongsTo Usuario

Se utiliza:

include

para realizar consultas con Eager Loading.

Ejecutar:

npm run e6
Buenas prácticas implementadas

✔ Uso de variables de entorno
✔ Consultas parametrizadas
✔ Manejo de errores con try/catch
✔ Uso de transacciones
✔ Separación de capas del proyecto
✔ Uso de ORM

Aprendizajes del módulo

Durante el desarrollo de este proyecto se aprendió a:

Conectar Node.js con PostgreSQL

Ejecutar consultas SQL seguras

Implementar CRUD en bases de datos

Manejar transacciones

Utilizar Sequelize como ORM

Implementar relaciones entre modelos

Autor

Proyecto desarrollado por:

Pamela Gutiérrez M
```
