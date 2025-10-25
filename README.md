# 🏢 Sistema de Gestión de Cartera de Clientes - Backend API

Sistema backend desarrollado en NestJS para la gestión integral de cartera de clientes, contactos y oportunidades comerciales.

## 🚀 Características

- **Autenticación JWT** - Registro y login seguro
- **Gestión de Clientes** - CRUD completo con tipos (Empresa/Individual)
- **Gestión de Contactos** - Contactos asociados a clientes
- **Base de Datos SQLite** - Con TypeORM y relaciones
- **API RESTful** - Endpoints bien estructurados y documentados

## 🛠️ Tecnologías

- [NestJS](https://nestjs.com/) - Framework backend
- [TypeORM](https://typeorm.io/) - ORM para base de datos
- [SQLite](https://www.sqlite.org/) - Base de datos (Desarrollo)
- [JWT](https://jwt.io/) - Autenticación
- [TypeScript](https://www.typescriptlang.org/) - Lenguaje

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/JorgeIAJ/client-management-backend.git

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run start:dev
```

📋 API Endpoints

## Autenticación

Método Endpoint Descripción
POST /auth/register Registro de usuarios
POST /auth/login Login y obtención de JWT

## Clientes

Método Endpoint Descripción
GET /clients Listar todos los clientes
GET /clients/:id Obtener cliente específico
POST /clients Crear nuevo cliente
PUT /clients/:id Actualizar cliente
DELETE /clients/:id Eliminar cliente
POST /clients/seed Datos de ejemplo

## Contactos

Método Endpoint Descripción
GET /contacts Listar todos los contactos
GET /contacts/:id Obtener contacto específico
GET /contacts/client/:clientId Contactos por cliente
POST /contacts Crear nuevo contacto
PUT /contacts/:id Actualizar contacto
DELETE /contacts/:id Eliminar contacto
POST /contacts/seed Datos de ejemplo

🗃️ Estructura del Proyecto

src/
├── auth/
│ ├── entities/
│ │ └── user.entity.ts
│ ├── auth.controller.ts
│ ├── auth.service.ts
│ └── auth.module.ts
├── clients/
│ ├── entities/
│ │ └── client.entity.ts
│ ├── clients.controller.ts
│ ├── clients.service.ts
│ └── clients.module.ts
├── contacts/
│ ├── entities/
│ │ └── contact.entity.ts
│ ├── contacts.controller.ts
│ ├── contacts.service.ts
│ └── contacts.module.ts
├── app.module.ts
└── main.ts

👨‍💻 Desarrollo

# Modo desarrollo

npm run start:dev

# Compilar

npm run build

# Producción

npm run start:prod

🌟 Ejemplo de Uso

# Crear datos de ejemplo

curl -X POST http://localhost:3000/clients/seed
curl -X POST http://localhost:3000/contacts/seed

# Listar clientes

curl http://localhost:3000/clients

# Registrar usuario

curl -X POST http://localhost:3000/auth/register \
 -H "Content-Type: application/json" \
 -d '{"email":"usuario@ejemplo.com","password":"123456","fullName":"Juan Pérez"}'
