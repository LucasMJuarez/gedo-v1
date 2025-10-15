# Guía de Instalación y Configuración - GEDO Frontend

## ✅ Estado del Proyecto

El proyecto ha sido creado exitosamente con la siguiente estructura:

### Archivos Creados:

#### Configuración Base
- ✅ `package.json` - Actualizado con React 19.1 y Material UI v6
- ✅ `README.md` - Documentación completa del proyecto
- ✅ `.env.example` - Plantilla para variables de entorno

#### Tema y Estilos
- ✅ `src/theme/theme.js` - Configuración personalizada de Material UI

#### Layout Components
- ✅ `src/components/layout/Header.jsx` - Barra de navegación responsive
- ✅ `src/components/layout/Footer.jsx` - Pie de página con enlaces
- ✅ `src/components/layout/MainLayout.jsx` - Layout principal

#### Common Components
- ✅ `src/components/common/LoadingSpinner.jsx` - Spinner de carga
- ✅ `src/components/common/ErrorBoundary.jsx` - Manejo de errores

#### Pages
- ✅ `src/pages/Home.jsx` - Página de inicio
- ✅ `src/pages/Documentos.jsx` - Gestión de documentos
- ✅ `src/pages/Expedientes.jsx` - Gestión de expedientes
- ✅ `src/pages/Consultas.jsx` - Búsqueda avanzada

#### Utilities
- ✅ `src/constants/index.js` - Constantes de la aplicación
- ✅ `src/utils/helpers.js` - Funciones de utilidad

#### Core Files
- ✅ `src/App.jsx` - Componente principal con routing
- ✅ `src/main.jsx` - Punto de entrada

## 🚀 Pasos para Ejecutar el Proyecto

### 1. Instalar Dependencias

Debido a problemas de bloqueo de archivos por OneDrive, hay que instalar las dependencias. Ejecuta:

```powershell
cd "c:\Users\lujuarez\OneDrive - NTT DATA EMEAL\Escritorio\GCBA\FrontDemoV2"
npm install
```

**Si tienes errores EBUSY:**

1. **Opción A (Recomendada):** Pausar OneDrive temporalmente
   - Clic derecho en el ícono de OneDrive en la bandeja del sistema
   - Seleccionar "Pausar sincronización" → "2 horas"
   - Ejecutar: `npm install`

2. **Opción B:** Instalar con --force
   ```powershell
   npm install --force
   ```

3. **Opción C:** Limpiar caché e instalar
   ```powershell
   npm cache clean --force
   npm install
   ```

### 2. Crear archivo .env (Opcional)

```powershell
Copy-Item .env.example .env
```

Edita el archivo `.env` según tus necesidades.

### 3. Ejecutar en Modo Desarrollo

```powershell
npm run dev
```

La aplicación estará disponible en: **http://localhost:5173/**

### 4. Build para Producción

```powershell
npm run build
```

### 5. Preview del Build

```powershell
npm run preview
```

## 📦 Dependencias Incluidas

### Production Dependencies:
- `react: ^19.1.1`
- `react-dom: ^19.1.1`
- `@mui/material: ^6.0.0`
- `@emotion/react: ^11.11.0`
- `@emotion/styled: ^11.11.0`
- `@mui/icons-material: ^6.0.0`
- `react-router-dom: ^6.22.0`

### Dev Dependencies:
- `vite: ^7.1.7`
- `@vitejs/plugin-react: ^5.0.4`
- `eslint: ^9.36.0`
- Y otros relacionados con ESLint

## 🎨 Características Implementadas

### 1. Sistema de Navegación
- ✅ Header responsive con menú hamburguesa para móviles
- ✅ Footer con enlaces y redes sociales
- ✅ React Router configurado con 4 páginas principales

### 2. Página de Inicio
- ✅ Hero section con CTAs
- ✅ 4 cards de funcionalidades principales
- ✅ Sección de estadísticas con números

### 3. Página de Documentos
- ✅ Tabla completa con documentos
- ✅ Barra de búsqueda
- ✅ Chips de estado con colores
- ✅ Acciones por fila (ver, descargar, editar, eliminar)

### 4. Página de Expedientes
- ✅ Tabla de expedientes
- ✅ Barra de progreso por expediente
- ✅ Contador de documentos
- ✅ Estados y filtros

### 5. Página de Consultas
- ✅ Formulario de búsqueda avanzada
- ✅ Múltiples filtros (tipo, estado, fechas)
- ✅ Resultados en formato de cards

### 6. Theme Personalizado
- ✅ Paleta de colores configurada
- ✅ Tipografía Roboto
- ✅ Componentes MUI personalizados
- ✅ Estilos consistentes

### 7. Componentes Comunes
- ✅ LoadingSpinner reutilizable
- ✅ ErrorBoundary para manejo de errores
- ✅ Constantes centralizadas
- ✅ Funciones de utilidad

## ⚠️ Notas Importantes

### Versión de Node.js
El proyecto funciona con Node.js v21.7.3, pero Vite recomienda v20.19+ o v22.12+. Considera actualizar Node.js para mejor compatibilidad.

### OneDrive
Si trabajas en una carpeta sincronizada con OneDrive, puede haber problemas de bloqueo de archivos durante `npm install`. Pausa la sincronización temporalmente.

### Variables de Entorno
Asegúrate de configurar las variables de entorno en el archivo `.env` antes de conectar a un backend real.

## 🔄 Próximos Pasos Sugeridos

1. **Conectar a Backend:**
   - Crear servicio HTTP con axios o fetch
   - Implementar llamadas a API reales
   - Agregar manejo de estados con Context API o Redux

2. **Autenticación:**
   - Implementar login/logout
   - Proteger rutas privadas
   - Almacenar tokens JWT

3. **Formularios:**
   - Crear formularios de creación/edición
   - Agregar validación de campos
   - Implementar carga de archivos

4. **Testing:**
   - Agregar Jest y React Testing Library
   - Escribir tests unitarios
   - Tests de integración

5. **Optimizaciones:**
   - Implementar lazy loading de componentes
   - Agregar paginación real
   - Optimizar rendimiento con React.memo

6. **Accesibilidad:**
   - Mejorar ARIA labels
   - Soporte para keyboard navigation
   - Alto contraste

## 📞 Soporte

Para problemas o preguntas:
- Revisar la documentación en `README.md`
- Consultar la consola del navegador para errores
- Verificar que todas las dependencias estén instaladas correctamente

---

**Proyecto:** GEDO - Sistema de Gestión Documental Electrónica
**Cliente:** GCBA - Gobierno de la Ciudad de Buenos Aires
**Empresa:** NTT DATA EMEAL
**Fecha:** Octubre 2024
