# 🚀 Configuración Rápida del Proyecto

## 📋 Pasos para Configurar

### 1. Variables de Entorno
Crea un archivo `.env` en la raíz del proyecto basado en `env.example`:

```bash
# Copia el archivo de ejemplo
cp env.example .env

# O crea el archivo manualmente con este contenido:
REACT_APP_API_URL=http://localhost:5127/api
```

### 2. Verificar Dependencias
```bash
npm install
```

### 3. Ejecutar el Proyecto
```bash
# Desarrollo
npm start

# Construcción para producción
npm run build
```

## 🔧 Configuración de la API

El proyecto está configurado para conectarse a una API backend en:
- **URL por defecto**: `http://localhost:5127/api`
- **Endpoint de login**: `POST /auth/login`
- **Endpoint de logout**: `POST /auth/logout`

## 📱 Acceso a la Aplicación

Una vez iniciado, la aplicación estará disponible en:
- **Desarrollo**: http://localhost:3000
- **Producción**: Según la configuración del servidor

## ✅ Verificación

Para verificar que todo funciona:
1. Abre http://localhost:3000 en tu navegador
2. Deberías ver la página de login
3. El botón de login estará deshabilitado hasta que ingreses un email válido
4. La validación de email funciona en tiempo real

## 🐛 Solución de Problemas

### Error de compilación
```bash
npm run build
```

### Limpiar caché
```bash
npm run build -- --reset-cache
```

### Reinstalar dependencias
```bash
rm -rf node_modules package-lock.json
npm install
```
