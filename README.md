# GEDO - Sistema de Gestión Documental Electrónica

Proyecto de frontend desarrollado con React 19.1, Vite y Material UI v6 para replicar el diseño del sistema GEDO del Gobierno de la Ciudad de Buenos Aires.

## 🚀 Tecnologías

- **React 19.1** - Librería de UI
- **Vite 7.1** - Build tool y dev server
- **Material UI v6** - Framework de componentes UI
- **React Router DOM** - Navegación entre páginas
- **Emotion** - CSS-in-JS para estilos

## 📋 Requisitos Previos

- Node.js v20.19+ o v22.12+ (se recomienda actualizar desde v21.7.3)
- npm v10+

## 🛠️ Instalación

1. **Instalar dependencias:**

```bash
npm install
```

Si tienes problemas con el bloqueo de archivos (por OneDrive), intenta:
- Pausar la sincronización de OneDrive temporalmente
- O ejecuta: `npm install --force`

## 🏃 Ejecución

Para ejecutar el proyecto en modo desarrollo:

```bash
npm run dev
```

El proyecto estará disponible en: `http://localhost:5173/`

## 📦 Build

Para crear una versión de producción:

```bash
npm run build
```

Para previsualizar el build:

```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
FrontDemoV2/
├── src/
│   ├── components/
│   │   └── layout/
│   │       ├── Header.jsx          # Barra de navegación superior
│   │       ├── Footer.jsx          # Pie de página
│   │       └── MainLayout.jsx      # Layout principal
│   ├── pages/
│   │   ├── Home.jsx               # Página de inicio
│   │   ├── Documentos.jsx         # Gestión de documentos
│   │   ├── Expedientes.jsx        # Gestión de expedientes
│   │   └── Consultas.jsx          # Búsqueda avanzada
│   ├── theme/
│   │   └── theme.js               # Configuración de tema MUI
│   ├── App.jsx                    # Componente raíz
│   └── main.jsx                   # Punto de entrada
├── package.json
└── vite.config.js
```

## 🎨 Características Implementadas

### 1. Página de Inicio (Home)
- Hero section con llamadas a la acción
- Cards de funcionalidades principales
- Sección de estadísticas

### 2. Gestión de Documentos
- Tabla con listado de documentos
- Búsqueda y filtros
- Acciones (ver, descargar, editar, eliminar)
- Estados con chips de colores

### 3. Gestión de Expedientes
- Tabla de expedientes con información detallada
- Barra de progreso para cada expediente
- Contador de documentos asociados
- Estados y carátulas

### 4. Consultas Avanzadas
- Formulario de búsqueda con múltiples filtros
- Filtros por tipo, estado y fechas
- Visualización de resultados en cards

### 5. Layout Responsive
- Header con navegación responsive (desktop/mobile)
- Footer con enlaces y redes sociales
- Menu hamburguesa para dispositivos móviles

## 🎨 Tema y Estilos

El proyecto utiliza un tema personalizado de Material UI con:
- Paleta de colores corporativa
- Tipografía Roboto
- Componentes personalizados (Buttons, Cards, AppBar)
- Espaciado y border radius consistentes

## 🔧 Configuración Adicional

### Actualizar Node.js (Recomendado)

El proyecto requiere Node.js v20.19+ o v22.12+. Para actualizar:

1. Descarga la versión LTS desde: https://nodejs.org/
2. O usa nvm: `nvm install 22` y `nvm use 22`

### Resolver Problemas de OneDrive

Si experimentas errores EBUSY durante la instalación:

1. Pausar OneDrive temporalmente
2. Ejecutar: `npm cache clean --force`
3. Reintentar: `npm install --force`

## 📝 Próximos Pasos

- [ ] Implementar formularios de creación/edición
- [ ] Conectar con API backend
- [ ] Agregar autenticación de usuarios
- [ ] Implementar carga de archivos
- [ ] Agregar más filtros y opciones de búsqueda
- [ ] Implementar paginación en tablas
- [ ] Agregar notificaciones y alertas
- [ ] Tests unitarios y de integración

## 👥 Contribución

Este proyecto está en desarrollo activo. Para contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto pertenece al Gobierno de la Ciudad de Buenos Aires (GCBA).

---

**Desarrollado para:** GCBA - NTT DATA EMEAL
**Fecha:** Octubre 2024
