# Portal de Actividades - Partido Morado

Portal web profesional para gestionar actividades de campaña del Partido Morado del Perú, desarrollado con **JavaScript puro** compatible con **GitHub Pages**.

## 🎯 Características

### ✅ Sistema de Autenticación
- **Login Seguro**: Credenciales de administrador (usuario: `admin`, contraseña: `admin54321$$`)
- **Control de Acceso**: 
  - **Administrador**: Acceso completo a CRUD (crear, editar, eliminar actividades)
  - **Visitante**: Acceso de solo lectura para ver actividades
- **Sesión Persistente**: Las sesiones se guardan en localStorage

### ✅ Gestión de Actividades (CRUD)
- **Crear**: Agregar nuevas actividades con fecha, hora, lugar y descripción
- **Editar**: Modificar actividades existentes
- **Eliminar**: Remover actividades con confirmación
- **Visualizar**: Ver todas las actividades organizadas por fecha

### ✅ Filtro de Fechas
- **Rango Configurable**: 30/01/2026 - 12/04/2026
- **Selector Diario**: Cambiar entre fechas para ver actividades del día
- **Validación**: Las fechas se validan automáticamente

### ✅ Almacenamiento
- **localStorage**: Datos persistentes en el navegador
- **Estructura JSON**: Cada actividad tiene campos bien definidos
- **Actividades de Ejemplo**: 4 actividades precargadas

### ✅ Diseño Responsivo
- **Mobile First**: Adaptable a todos los tamaños de pantalla
- **Identidad Visual**: Colores del Partido Morado (púrpura vibrante)
- **Animaciones Suaves**: Transiciones fluidas y efectos visuales

## 📋 Estructura de Datos

Cada actividad se almacena con la siguiente estructura JSON:

```json
{
  "id": "1",
  "nombre": "Nombre de la Actividad",
  "hora": "09:00",
  "lugar": "Ubicación de la actividad",
  "fecha": "2026-01-31",
  "descripcion": "Detalles adicionales (opcional)"
}
```

### Campos:
- **id**: Identificador único (generado automáticamente)
- **nombre**: Nombre o título de la actividad
- **hora**: Hora en formato 24h (HH:MM)
- **lugar**: Ubicación geográfica de la actividad
- **fecha**: Fecha en formato ISO (YYYY-MM-DD)
- **descripcion**: Detalles adicionales (opcional)

## 🚀 Instalación y Uso

### Opción 1: Uso Local
```bash
# Clonar o descargar el repositorio
cd partido-morado-portal-v2

# Iniciar un servidor local (Python)
python3 -m http.server 8000

# O con Node.js
npx http-server

# Acceder a http://localhost:8000
```

### Opción 2: GitHub Pages
1. Subir los archivos a un repositorio de GitHub
2. Habilitar GitHub Pages en Settings → Pages
3. Seleccionar la rama `main` como fuente
4. El portal estará disponible en `https://usuario.github.io/repositorio`

## 🔐 Credenciales de Acceso

### Administrador
- **Usuario**: `admin`
- **Contraseña**: `admin54321$$`
- **Permisos**: CRUD completo

### Visitante
- Acceso sin credenciales
- **Permisos**: Solo lectura

## 📝 Guía de Uso

### Para Administradores

#### Crear una Nueva Actividad
1. Haz clic en el botón **"Nueva Actividad"** en el header
2. Completa los campos requeridos:
   - Nombre de la actividad
   - Fecha (rango: 30/01/2026 - 12/04/2026)
   - Hora
   - Lugar
3. Opcionalmente, añade una descripción
4. Haz clic en **"Crear Actividad"**

#### Editar una Actividad
1. En el card de la actividad, haz clic en el botón de **lápiz** (editar)
2. Modifica los datos que desees
3. Haz clic en **"Actualizar Actividad"**

#### Eliminar una Actividad
1. En el card de la actividad, haz clic en el botón de **papelera** (eliminar)
2. Confirma la eliminación en el diálogo que aparece

### Para Todos los Usuarios

#### Ver Actividades
1. Selecciona una fecha en el **filtro de fechas**
2. Las actividades del día se mostrarán automáticamente
3. Están ordenadas por hora de inicio

#### Cambiar Fecha
1. Usa el selector de fecha en la sección de filtro
2. Solo puedes seleccionar fechas dentro del rango permitido (30/01/2026 - 12/04/2026)

#### Cerrar Sesión
1. Haz clic en el botón **"Cerrar Sesión"** en el header
2. Serás redirigido a la pantalla de login

## 🎨 Paleta de Colores

- **Púrpura Vibrante**: #6B2D8C (color primario del Partido Morado)
- **Púrpura Profundo**: #5B1E7F (variante oscura)
- **Púrpura Claro**: #E8D5F2 (acentos y fondos)
- **Naranja Energético**: #FF6B35 (llamadas a acción)
- **Blanco**: #FFFFFF (fondo principal)
- **Gris Oscuro**: #2D2D2D (texto principal)

## 📱 Responsividad

El portal es completamente responsive:
- **Desktop**: Grid de 3 columnas
- **Tablet**: Grid de 2 columnas
- **Móvil**: Grid de 1 columna

Todos los elementos se adaptan automáticamente al tamaño de pantalla.

## 🔧 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos embebidos (sin dependencias)
- **JavaScript Vanilla**: Lógica sin frameworks
- **Bootstrap Icons**: Iconografía
- **localStorage**: Almacenamiento persistente

## 📦 Archivos del Proyecto

```
partido-morado-portal-v2/
├── index.html          # Archivo principal (HTML + CSS embebido)
├── app.js              # Lógica de JavaScript puro
└── README.md           # Este archivo
```

## 🌐 Compatibilidad

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Navegadores móviles (iOS Safari, Chrome Mobile)

## 💾 Almacenamiento de Datos

Los datos se almacenan en `localStorage` del navegador:
- **Clave de actividades**: `pm_activities`
- **Clave de sesión**: `pm_session`

**Nota**: Los datos se guardan localmente en el navegador. Si se borra el historial/caché, los datos se perderán.

## 🚨 Notas Importantes

1. **Rango de Fechas**: Solo se pueden crear/editar actividades entre 30/01/2026 y 12/04/2026
2. **Validación**: El sistema valida automáticamente todas las entradas
3. **Seguridad**: Las credenciales se validan en el cliente (para producción, se recomienda validación en servidor)
4. **Persistencia**: Los datos persisten entre sesiones del navegador

## 📞 Soporte

Para reportar problemas o sugerencias, contacta al equipo del Partido Morado.

---

**Versión**: 1.0.0  
**Última actualización**: Enero 2026  
**Desarrollado para**: Partido Morado del Perú
