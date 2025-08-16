# Hirsch Frontend

Proyecto Frontend desarrollado con React, TypeScript y Ant Design para la aplicación Hirsch.

## 🚀 Tecnologías Utilizadas

- **React 18.3.1** - Biblioteca de interfaz de usuario
- **TypeScript 4.9.5** - Superset de JavaScript con tipado estático
- **Ant Design 5.21.5** - Biblioteca de componentes de UI
- **Redux Toolkit** - Manejo de estado de la aplicación
- **Redux Thunk** - Middleware para acciones asíncronas
- **Axios 1.8.1** - Cliente HTTP para llamadas a la API

## 📋 Requisitos Previos

- **Node.js 22.14.0** (versión específica requerida)
- **npm** (incluido con Node.js)

## 🛠️ Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone <url-del-repositorio>
   cd hirsch-frontend
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   Crear un archivo `.env` en la raíz del proyecto:
   ```env
   REACT_APP_API_URL=http://localhost:5127/api
   ```

## 🚀 Ejecutar el Proyecto

### Desarrollo
```bash
npm start
```
El proyecto se abrirá en [http://localhost:3000](http://localhost:3000)

### Construcción para Producción
```bash
npm run build
```

### Ejecutar Tests
```bash
npm test
```

## 📁 Estructura del Proyecto

```
src/
├── components/                    # Componentes reutilizables
│   ├── CharacterImage.tsx        # Imagen de usuario con avatar fallback
│   ├── CharacterDetailsModal.tsx # Modal de detalles del usuario
│   ├── ContextMenu.tsx           # Menú contextual (click derecho)
│   ├── ActionsDropdown.tsx       # Dropdown de acciones en lote
│   ├── UserRegistrationForm.tsx  # Formulario de registro de usuarios
│   └── Navigation.tsx            # Navegación condicional
├── pages/                        # Páginas de la aplicación
│   ├── Login.tsx                 # Página de inicio de sesión
│   └── UsersList.tsx             # Dashboard con grid de usuarios
├── store/                        # Configuración de Redux
│   ├── actions/                  # Acciones de Redux
│   │   ├── authActions.ts        # Acciones de autenticación
│   │   └── userActions.ts        # Acciones de usuarios
│   ├── slices/                   # Slices de Redux
│   │   ├── authSlice.ts          # Estado de autenticación
│   │   └── userSlice.ts          # Estado de usuarios
│   ├── hooks.ts                  # Hooks personalizados
│   └── index.ts                  # Store principal
├── services/                     # Servicios de API
│   ├── authService.ts            # Servicio de autenticación
│   └── userService.ts            # Servicio de usuarios
├── types/                        # Tipos TypeScript
│   ├── auth.ts                   # Tipos de autenticación
│   └── user.ts                   # Tipos de usuarios
├── config/                       # Configuración de la aplicación
│   └── config.ts                 # Configuración principal
└── styles/                       # Estilos SCSS (módulos)
    ├── components/               # Estilos de componentes
    └── pages/                    # Estilos de páginas
```

## 🔐 Funcionalidades Implementadas

### 1. Página de Login
- ✅ Formulario de inicio de sesión con validación
- ✅ Validación de formato de email en tiempo real
- ✅ Botón de login habilitado solo cuando el email es válido
- ✅ Integración con API backend
- ✅ Manejo de errores y estados de carga
- ✅ Diseño responsive con Ant Design

### 2. Dashboard de Usuarios (Grid)
- ✅ Lista de usuarios con paginación
- ✅ Búsqueda por nombre o email
- ✅ Selección múltiple de usuarios
- ✅ Contador de favoritos en tiempo real
- ✅ Cambio de tamaño de página (10, 25, 50, 100)
- ✅ Integración completa con backend real

### 3. Gestión de Favoritos
- ✅ Toggle de favoritos individual
- ✅ Acciones en lote para múltiples usuarios
- ✅ Actualización en tiempo real del contador
- ✅ Persistencia en backend

### 4. Acciones de Usuario
- ✅ **Dropdown de Acciones**: Toggle de favoritos y mostrar detalles
- ✅ **Menú Contextual (Click derecho)**: Acciones rápidas por usuario
- ✅ **Registro de Nuevos Usuarios**: Formulario completo con validación
- ✅ **Modal de Detalles**: Información completa del usuario

### 5. Componentes Avanzados
- ✅ **CharacterImage**: Imágenes de usuario con fallback a avatar
- ✅ **CharacterDetailsModal**: Modal con información detallada
- ✅ **ContextMenu**: Menú contextual con click derecho
- ✅ **ActionsDropdown**: Acciones en lote para usuarios seleccionados
- ✅ **UserRegistrationForm**: Formulario de registro con delay de 3s

### 6. Estado de la Aplicación
- ✅ Store Redux configurado con múltiples slices
- ✅ Slice de autenticación y usuarios
- ✅ Acciones asíncronas con Redux Thunk
- ✅ Persistencia de token en localStorage
- ✅ Manejo de estados de carga y errores

### 7. Servicios de API
- ✅ Servicio de autenticación con Axios
- ✅ Servicio de usuarios (lista, detalles, favoritos, registro)
- ✅ Configuración de URL base de API
- ✅ Manejo de errores HTTP y validaciones
- ✅ Headers de autorización automáticos

## 🎨 Características de UI/UX

- **Diseño Moderno**: Interfaz limpia y profesional con Ant Design
- **Responsive**: Adaptable a diferentes tamaños de pantalla
- **Validación en Tiempo Real**: Feedback inmediato al usuario
- **Estados de Carga**: Indicadores visuales durante operaciones
- **Manejo de Errores**: Mensajes claros y útiles
- **Localización**: Interfaz en español
- **SCSS Modules**: Estilos modulares y organizados (sin estilos inline)
- **Interacciones Avanzadas**: Click derecho, dropdowns, modales
- **Animaciones**: Transiciones suaves y efectos hover
- **Accesibilidad**: Navegación por teclado y lectores de pantalla

## 🔧 Configuración de Desarrollo

### Variables de Entorno
- `REACT_APP_API_URL`: URL base de la API backend

### Scripts Disponibles
- `npm start`: Inicia el servidor de desarrollo
- `npm run build`: Construye la aplicación para producción
- `npm test`: Ejecuta los tests
- `npm run eject`: Expone la configuración de webpack (irreversible)

## 🌐 Endpoints de API Utilizados

### Autenticación
- `POST /api/auth/login` - Inicio de sesión
- `POST /api/auth/logout` - Cierre de sesión

### Usuarios
- `GET /api/users` - Lista de usuarios con paginación
- `GET /api/users/{id}` - Detalles de un usuario específico
- `POST /api/users/register` - Registro de nuevo usuario
- `POST /api/users/{id}/favorites` - Toggle de favoritos

### Parámetros de Consulta
- `page`: Número de página (default: 1)
- `itemsPerPage`: Elementos por página (10, 25, 50, 100)
- `search`: Término de búsqueda opcional

## 🛠️ Características Técnicas

### Arquitectura
- **Componentes Funcionales**: Uso exclusivo de React Hooks
- **TypeScript**: Tipado completo sin tipos `any` o `unknown`
- **Redux Toolkit**: Estado centralizado con slices
- **SCSS Modules**: Estilos modulares y encapsulados
- **Lazy Loading**: Carga eficiente de componentes

### Performance
- **Code Splitting**: División automática del bundle
- **Memoización**: Optimización de re-renders
- **Debouncing**: Búsqueda optimizada con delay
- **Paginación**: Carga incremental de datos

### Seguridad
- **Validación de Entrada**: Sanitización de datos del usuario
- **Tokens JWT**: Autenticación segura
- **Headers de Autorización**: Protección de endpoints
- **CORS**: Configuración de seguridad del navegador

## 📱 Compatibilidad

- **Navegadores**: Chrome, Firefox, Safari, Edge (versiones modernas)
- **Dispositivos**: Desktop, Tablet, Mobile
- **Sistemas Operativos**: Windows, macOS, Linux

## 🤝 Contribución

### Guías de Desarrollo
- **Componentes**: Usar exclusivamente componentes funcionales con hooks
- **Estilos**: Implementar solo con SCSS modules (no estilos inline)
- **Tipos**: Definir interfaces completas sin tipos `any` o `unknown`
- **Estado**: Usar Redux Toolkit para manejo de estado global
- **API**: Implementar servicios con manejo de errores robusto

### Proceso de Contribución
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Implementa siguiendo las guías de desarrollo
4. Asegúrate de que el proyecto compile sin errores (`npm run build`)
5. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
6. Push a la rama (`git push origin feature/AmazingFeature`)
7. Abre un Pull Request con descripción detallada

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Para soporte técnico o preguntas, contacta al equipo de desarrollo.

---

**Desarrollado con ❤️ por el equipo Hirsch**
