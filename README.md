# API REST con Tablas Relacionadas — Tienda de Juegos

API REST desarrollada con **Node.js**, **Express**, **Sequelize** y **MySQL** a partir del repositorio base `apiBaseWithNode`. Implementa operaciones CRUD completas con validaciones, manejo de errores, eliminación lógica y relación **1:N** entre `categorias` y `juegos`.

## Tecnologías utilizadas

- Node.js (ES Modules)
- Express
- Sequelize ORM
- MySQL (`mysql2`)
- Dotenv y CORS

## Modelo de datos (Relación 1:N)

- **`categorias` (Tabla padre):** `id` (PK), `nombre` (único), `descripcion`, `estado`, `createdAt`, `updatedAt`.
- **`juegos` (Tabla hija):** `id` (PK), `titulo`, `plataforma`, `precio`, `stock`, `estado`, `categoria_id` (FK -> `categorias.id`), `createdAt`, `updatedAt`.

Una categoría puede tener muchos juegos (`hasMany`), y cada juego pertenece a una categoría (`belongsTo`).

## Instalación y ejecución

1. Clonar el repositorio e instalar dependencias:
   ```bash
   git clone https://github.com/jarusko-0/api-tablas-relacionadas.git
   cd api-tablas-relacionadas
   npm install
   ```
2. Crear una base de datos MySQL llamada `api_juegos`.
3. Copiar `.env.example` a `.env` y completar los datos de conexión locales.
4. Ejecutar el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```

## Endpoints disponibles

### Categorías (`/api/categorias`)

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/categorias` | Lista categorías activas con sus juegos relacionados. |
| `GET` | `/api/categorias/:id` | Consulta una categoría activa por ID con sus juegos. |
| `POST` | `/api/categorias` | Crea una nueva categoría. |
| `PUT` | `/api/categorias/:id` | Actualiza una categoría existente. |
| `DELETE` | `/api/categorias/:id` | Elimina lógicamente una categoría (`estado = false`). |

**Ejemplo JSON (`POST /api/categorias`):**
```json
{
  "nombre": "Accion",
  "descripcion": "Juegos de accion y aventura"
}
```

### Juegos (`/api/juegos`)

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/juegos` | Lista juegos activos junto con su categoría. |
| `GET` | `/api/juegos/:id` | Consulta un juego activo por ID con su categoría. |
| `POST` | `/api/juegos` | Crea un nuevo juego asociado a una categoría activa. |
| `PUT` | `/api/juegos/:id` | Actualiza un juego existente. |
| `DELETE` | `/api/juegos/:id` | Elimina lógicamente un juego (`estado = false`). |

**Ejemplo JSON (`POST /api/juegos`):**
```json
{
  "titulo": "God of War",
  "plataforma": "PS5",
  "precio": 59.99,
  "stock": 10,
  "categoria_id": 1
}
```