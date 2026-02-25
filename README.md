# E1-M7 – Configuración de Conexión a Base de Datos PostgreSQL desde Node.js

---

## 1. Introducción

El presente proyecto tiene como finalidad implementar la conexión entre una aplicación desarrollada en Node.js y una base de datos PostgreSQL utilizando la librería oficial `pg` (node-postgres).

Se aplica el uso de un **Pool de conexiones**, considerado la práctica recomendada para la gestión eficiente y controlada de conexiones a bases de datos en entornos de aplicación.

---

## 2. Objetivo

Establecer y verificar una conexión funcional a PostgreSQL mediante:

- Configuración segura de credenciales utilizando variables de entorno.
- Implementación de un Pool de conexiones.
- Uso de programación asíncrona con `async/await`.
- Manejo estructurado de errores mediante `try...catch`.

---

## 3. Tecnologías Utilizadas

| Tecnología | Descripción                                     |
| ---------- | ----------------------------------------------- |
| Node.js    | Entorno de ejecución JavaScript                 |
| PostgreSQL | Sistema de gestión de bases de datos relacional |
| pg         | Driver oficial para PostgreSQL en Node.js       |
| dotenv     | Gestión de variables de entorno                 |

---

## 4. Arquitectura de la Solución

La solución implementa un script independiente (`db-connect.js`) cuya función es:

1. Leer variables de entorno.
2. Configurar un Pool de conexiones.
3. Intentar establecer conexión con la base de datos.
4. Ejecutar una consulta de prueba.
5. Manejar posibles errores.
6. Liberar recursos correctamente.

### 4.1 Pool de Conexiones

El uso de `Pool` permite:

- Reutilizar conexiones activas.
- Reducir la sobrecarga de creación/destrucción de conexiones.
- Optimizar el rendimiento.
- Gestionar recursos de manera controlada.

---

## 5. Configuración del Entorno

### 5.1 Instalación de Dependencias

```bash
npm install
5.2 Variables de Entorno

Por razones de seguridad, las credenciales no se incluyen en el código fuente.

Se debe crear un archivo .env en la raíz del proyecto con el siguiente formato:

DATABASE_URL=postgresql://USUARIO:CONTRASEÑA@HOST:PUERTO/NOMBRE_DB
Ejemplo local:
DATABASE_URL=postgresql://postgres:1234@localhost:5432/postgres

El archivo .env está excluido del repositorio mediante .gitignore.

6. Ejecución del Script

Para ejecutar la verificación de conexión:

node db-connect.js
7. Funcionamiento del Script

El proceso interno del script sigue la siguiente secuencia:

Validación de la variable DATABASE_URL.

Inicialización del Pool.

Solicitud de conexión mediante await pool.connect().

Ejecución de consulta SQL de prueba:

SELECT NOW() AS ahora;

Liberación del cliente con client.release().

Cierre del pool mediante pool.end().

8. Manejo de Errores

Se implementa un bloque try...catch que permite capturar errores tales como:

Credenciales incorrectas.

Base de datos inexistente.

Usuario no registrado.

Servidor PostgreSQL inactivo.

Problemas de red.

Los errores son reportados en consola para facilitar el proceso de depuración.

9. Buenas Prácticas Aplicadas

Uso de variables de entorno para protección de credenciales.

Separación de configuración y lógica.

Liberación explícita de recursos.

Implementación de control de errores.

Uso de async/await para claridad y mantenimiento del código.

10. Estructura del Proyecto
E1-M7/
│
├── db-connect.js
├── package.json
├── package-lock.json
├── .gitignore
├── .env (no incluido en el repositorio)
└── README.md
```
