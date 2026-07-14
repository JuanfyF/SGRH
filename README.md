# Sistema de Gestión de Recursos Humanos 👥

> 📌 **Proyecto personal de portafolio.** Desarrollado como proyecto de práctica y aprendizaje para demostrar habilidades en React.

Aplicación web construida con **React** para la gestión (CRUD) de empleados dentro de un sistema de Recursos Humanos: permite **listar**, **agregar** y **editar** registros de empleados, utilizando **React Router** para la navegación y **Axios** para el consumo de una API REST.

📅 **Periodo de desarrollo:** marzo - junio de 2025

## ✨ Características

- 📋 **Listado de empleados**
- ➕ **Agregar** nuevos empleados
- ✏️ **Editar** empleados existentes
- 🔢 **Campos numéricos formateados** (react-number-format) para datos como salario o teléfono
- 🧭 **Navegación** mediante React Router (rutas: `/`, `/agregar`, `/editar/:id`)
- 🔌 **Consumo de API REST** mediante Axios

## 🛠️ Stack Tecnológico

| Categoría | Tecnología |
|---|---|
| Frontend | React 18 |
| Enrutamiento | React Router (`react-router-dom` v6) |
| Cliente HTTP | Axios |
| Formato de datos | react-number-format |
| Datos | API REST propia *(backend no incluido en este repositorio)* |


## ⚙️ Instalación

### Requisitos previos

- **Node.js** (v16 o superior recomendado)
- **npm** o **yarn**

### Pasos

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/JuanfyF/SGRH.git
   cd tu-repositorio
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Configura la conexión al backend (si aplica)**
   Si el proyecto consume una API, crea un archivo `.env` en la raíz con la URL base:
   ```
   REACT_APP_API_URL=http://localhost:PUERTO/api
   ```

4. **Ejecuta la aplicación en modo desarrollo**
   ```bash
   npm start
   ```
   La app estará disponible en `http://localhost:3000`.

5. **Compilar para producción**
   ```bash
   npm run build
   ```

## 🗺️ Roadmap

- [ ] Eliminar empleados
- [ ] Validación de formularios
- [ ] Paginación y búsqueda en el listado
- [ ] Manejo de errores y estados de carga
- [ ] Documentar o incluir el backend/API consumida

## 🎯 Objetivo del proyecto

Este repositorio forma parte de mi portafolio como desarrollador y busca demostrar experiencia práctica en:

- Desarrollo de interfaces con React
- Manejo de rutas con React Router
- Operaciones CRUD en el frontend

## 📄 Licencia

Este proyecto está bajo la licencia **MIT**. Consulta el archivo `LICENSE` para más detalles.

## 📬 Contacto

Desarrollado por Juan Fernando Flores Culqui como proyecto personal de portafolio.
