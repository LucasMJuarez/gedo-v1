# Comandos Útiles - GEDO Frontend

## 📦 Instalación

```powershell
# Instalar dependencias
npm install

# Instalar con force (si hay problemas de bloqueo)
npm install --force

# Instalar con legacy peer deps
npm install --legacy-peer-deps

# Limpiar caché e instalar
npm cache clean --force
npm install
```

## 🏃 Desarrollo

```powershell
# Iniciar servidor de desarrollo
npm run dev

# El servidor iniciará en http://localhost:5173/
```

## 🏗️ Build

```powershell
# Crear build de producción
npm run build

# Los archivos se generarán en /dist
```

## 👀 Preview

```powershell
# Previsualizar el build de producción
npm run preview
```

## 🧹 Limpieza

```powershell
# Limpiar node_modules y reinstalar
Remove-Item -Recurse -Force node_modules
npm install

# Limpiar caché de npm
npm cache clean --force

# Limpiar dist
Remove-Item -Recurse -Force dist
```

## 📝 ESLint

```powershell
# Ejecutar linter
npm run lint

# El proyecto ya incluye configuración de ESLint
```

## 🔧 Solución de Problemas

### Error EBUSY (OneDrive)

```powershell
# 1. Pausar OneDrive
# 2. Ejecutar:
npm cache clean --force
Start-Sleep -Seconds 5
npm install --force
```

### Puerto 5173 ocupado

```powershell
# Ver qué proceso usa el puerto
netstat -ano | findstr :5173

# Matar el proceso (reemplazar PID con el número del proceso)
taskkill /PID <PID> /F

# O cambiar el puerto en vite.config.js
```

### Actualizar Node.js

```powershell
# Verificar versión actual
node --version

# Descargar e instalar desde:
# https://nodejs.org/

# Verificar después de instalar
node --version
npm --version
```

## 📦 Agregar Nuevas Dependencias

```powershell
# Instalar nueva dependencia
npm install <paquete>

# Instalar como dev dependency
npm install -D <paquete>

# Ejemplos útiles:
npm install axios              # Cliente HTTP
npm install @tanstack/react-query  # Data fetching
npm install formik yup         # Manejo de formularios
npm install date-fns           # Manejo de fechas
npm install recharts           # Gráficos
npm install react-hook-form    # Formularios ligeros
```

## 🧪 Testing (Para implementar)

```powershell
# Instalar Jest y React Testing Library
npm install -D @testing-library/react @testing-library/jest-dom vitest

# Ejecutar tests
npm run test

# Tests con coverage
npm run test:coverage
```

## 🔐 Variables de Entorno

```powershell
# Copiar archivo de ejemplo
Copy-Item .env.example .env

# Editar .env con tu editor preferido
notepad .env
# o
code .env
```

## 🌐 Servidor Local con Puerto Específico

Editar `vite.config.js`:

```javascript
export default {
  server: {
    port: 3000,  // Cambiar puerto
    open: true,  // Abrir navegador automáticamente
  }
}
```

## 📊 Analizar Bundle Size

```powershell
# Instalar herramienta
npm install -D rollup-plugin-visualizer

# Configurar en vite.config.js y ejecutar build
npm run build
```

## 🔄 Git Commands

```powershell
# Inicializar repositorio
git init

# Agregar archivos
git add .

# Commit inicial
git commit -m "Initial commit: React 19.1 + Vite + MUI v6"

# Conectar a repositorio remoto
git remote add origin <url-del-repo>

# Push
git push -u origin main
```

## 🚀 Deploy

### Netlify

```powershell
# Instalar Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

### Vercel

```powershell
# Instalar Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### GitHub Pages

```powershell
# Instalar gh-pages
npm install -D gh-pages

# Agregar en package.json:
# "homepage": "https://<usuario>.github.io/<repo>",
# "predeploy": "npm run build",
# "deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

## 🔍 Comandos de Desarrollo Útiles

```powershell
# Ver estructura del proyecto
tree /F

# Contar líneas de código
Get-ChildItem -Recurse -Include *.jsx,*.js | Get-Content | Measure-Object -Line

# Buscar en archivos
Select-String -Path .\src\**\*.jsx -Pattern "useState"

# Ver tamaño del proyecto
Get-ChildItem -Recurse | Measure-Object -Property Length -Sum
```

## 📱 Abrir en Dispositivos Móviles

```powershell
# Obtener IP local
ipconfig

# Buscar IPv4 Address (ejemplo: 192.168.1.100)

# Iniciar con host
npm run dev -- --host

# Acceder desde móvil:
# http://192.168.1.100:5173
```

## 🎨 Actualizar Material UI

```powershell
# Ver versión actual
npm list @mui/material

# Actualizar a última versión
npm update @mui/material @mui/icons-material

# O instalar versión específica
npm install @mui/material@^6.1.0
```

## 📚 Recursos Útiles

- React Docs: https://react.dev
- Vite Docs: https://vite.dev
- Material UI: https://mui.com/material-ui/
- React Router: https://reactrouter.com/

---

**Tip:** Guarda este archivo para referencia rápida de comandos! 💡
