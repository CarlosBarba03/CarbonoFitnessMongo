# Carbono Fitness Clinic — Sistema de Gestión de Socios

Aplicación web Full-Stack desarrollada con el stack **MERN** (MongoDB, Express.js, React y Node.js) para la administración de socios, planes de membresía, ingresos y control de acceso de **Carbono Fitness Clinic**.

## Tecnologías utilizadas

* **Base de datos:** MongoDB + Mongoose (`gimnasioDB`)
* **Backend:** Node.js, Express.js, CORS, Dotenv
* **Frontend:** React 19, Vite, Axios, CSS3
* **Pruebas de API:** Postman (`API Gimnasio.postman_collection.json`)

## Estructura del proyecto

```text
proyecto-gimnasio/
├── backend/
│   ├── config/db.js
│   ├── controllers/socioController.js
│   ├── models/Socio.js
│   ├── routes/socioRoutes.js
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── services/socioService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── index.html
│   └── package.json
├── API Gimnasio.postman_collection.json
├── .gitignore
└── README.md