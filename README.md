# TechLab API Rest

API Rest desarrollada con Node.js, Express, Firebase Firestore y autenticación con JWT para la gestión de productos de una tienda en línea.

## Instalación

1. Instalar dependencias:
   npm install

2. Configurar las variables de entorno en un archivo `.env` tomando como referencia `.env.example`.

3. Ejecutar en local:
   npm run start

## Endpoints

### Autenticación
- `POST /auth/login` — Valida credenciales y devuelve un Bearer Token JWT.

### Productos (rutas protegidas con Bearer Token)
- `GET /api/products` — Devuelve todos los productos.
- `GET /api/products/:id` — Devuelve un producto por su ID.
- `POST /api/products/create` — Crea un nuevo producto en Firestore.
- `PUT /api/products/:id` — Actualiza un producto existente.
- `DELETE /api/products/:id` — Elimina un producto por su ID.