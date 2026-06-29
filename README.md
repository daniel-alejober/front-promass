# 📦 Frontend – Sistema de Proveedores

Frontend desarrollado en Next.js (App Router) para la gestión de proveedores, autenticación JWT, control de roles y permisos, y UI con PrimeReact.

---

# 🧪 Requisitos

- Node.js 18 o superior
- npm o yarn
- Backend NestJS en ejecución
- Base de datos configurada en el backend
- Variables de entorno correctamente definidas

---

# 🚀 Instalación

- Clonar repositorio
git clone <repo-url>

- Entrar al proyecto
cd frontend

- Instalar dependencias
npm install

---

# ⚙️ Variables de entorno

- NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
- NEXT_PUBLIC_URL=http://localhost:3000/

---

# ▶️ Ejecutar proyecto

- npm run dev

Abrir en navegador:
- http://localhost:3000

---

# 🔗 HTTP Client

- Axios centralizado
- Interceptors globales
- Logging automático
- x-request-id en headers
- Manejo global de errores

---

# 🔐 Autenticación

- JWT access_token

Flujo:
- Login
- Guardado de token
- Requests automáticos
- 401 → logout

---

# 👤 Roles y permisos

Roles:
- ADMIN
- EJECUTIVO

Permisos:
- create
- update
- delete
- view

Helpers:
- hasRole("ADMIN")
- hasPermission("create")
- isAdmin()

---

# 🧾 Proveedores

- Listado
- Crear
- Editar
- Eliminar

---

# 🧩 UI

- PrimeReact
- React Hook Form
- Zod
- Componentes reutilizables

---

# 🎨 Tema

- TailwindCSS
- Dark mode global
- Theme switcher

---

# 📊 Logging

- POST /api/logs
- Request logging
- Error logging
- Response logging

---

# ❌ Sesión

Si ocurre 401:
- Limpiar cookies
- Limpiar localStorage
- Redirigir a login
- Mostrar alerta

---

# ⚙️ Decisiones técnicas

- Axios centralizado
- Interceptors globales
- Control de permisos en frontend
- UI basada en roles

---

# 📁 Estructura

- /app
- /components
- /context
- /features
- /hooks
- /lib/http
- /utils

---

# 🚀 Estado del proyecto

- Auth ✔
- CRUD proveedores ✔
- Roles ✔
- Permisos ✔
- Interceptors ✔
- UI ✔