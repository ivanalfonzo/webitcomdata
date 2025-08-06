# 🚀 ITCOMDATA - Instrucciones de Despliegue

## 📋 Requisitos Previos
- Node.js (versión 16 o superior)
- npm o yarn instalado
- Acceso a cPanel en tu hosting

## 🏠 Ejecución Local

### 1. Instalar dependencias
```bash
cd frontend
yarn install
# o si usas npm:
npm install
```

### 2. Ejecutar el proyecto
```bash
yarn start
# o si usas npm:
npm start
```

El sitio se abrirá automáticamente en `http://localhost:3000`

### 3. Probar funcionalidades
✅ **Navegación:** Prueba todos los menús (Inicio, Nosotros, Portafolio, Contacto)
✅ **Responsivo:** Reduce el tamaño de la ventana para probar móvil/tablet
✅ **Animaciones:** Haz scroll para ver las estadísticas animarse
✅ **Formulario:** Prueba el formulario de contacto (simulación)
✅ **Filtros:** En Portafolio, prueba los filtros por categoría

## 🌐 Despliegue en Hosting cPanel

### Paso 1: Generar build de producción
```bash
cd frontend
yarn build
# o si usas npm:
npm run build
```

Esto creará una carpeta `build/` con todos los archivos optimizados.

### Paso 2: Preparar archivos para cPanel

Los archivos que necesitas subir están en la carpeta `frontend/build/`:
```
build/
├── static/
│   ├── css/
│   ├── js/
│   └── media/
├── index.html
├── favicon.ico
├── logo192.png
├── logo512.png
├── manifest.json
└── robots.txt
```

### Paso 3: Subir a cPanel

1. **Acceder a cPanel:**
   - Entra a tu panel de cPanel
   - Busca "Administrador de archivos" o "File Manager"

2. **Navegar al directorio web:**
   - Ve a `public_html/` (o el directorio de tu dominio)
   - Si es un subdominio: `public_html/subdominio/`

3. **Limpiar directorio (opcional):**
   - Elimina archivos existentes si es necesario
   - **¡CUIDADO!** No elimines archivos del sistema como `.htaccess`

4. **Subir archivos:**
   - Selecciona todos los archivos de la carpeta `build/`
   - Súbelos al directorio raíz de tu dominio
   - **IMPORTANTE:** Sube el CONTENIDO de la carpeta build, no la carpeta build en sí

### Paso 4: Configurar .htaccess (para React Router)

Crea un archivo `.htaccess` en el directorio raíz con este contenido:

```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]

# Caché para recursos estáticos
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>

# Compresión GZIP
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>
```

## 🔧 Mantenimiento y Actualizaciones

### Para hacer cambios al sitio:
1. Edita los archivos en tu computadora
2. Ejecuta `yarn build` nuevamente
3. Sube solo los archivos modificados a cPanel

### Archivos principales para editar:
- **Contenido:** `src/components/mock.js` (datos de servicios, equipo, etc.)
- **Estilos:** `src/App.css`
- **Páginas:** archivos en `src/pages/`
- **Componentes:** archivos en `src/components/`

## 🎨 Personalización Fácil

### Cambiar colores principales:
Edita las variables en `src/App.css`:
```css
:root {
  --brand-primary: #00FFD1;  /* Color principal */
  --brand-hover: rgba(0, 255, 209, 0.1);
  --brand-active: #6FD2C0;
}
```

### Cambiar información de la empresa:
Edita `src/components/mock.js`:
```javascript
company: {
  name: "ITCOMDATA",
  phone: "+52 (55) 1234-5678",
  email: "contacto@itcomdata.com",
  // ... más configuraciones
}
```

## 📱 Verificación Post-Despliegue

Después del despliegue, verifica:
- ✅ El sitio carga correctamente
- ✅ Todas las páginas funcionan (Inicio, Nosotros, Portafolio, Contacto)
- ✅ Las imágenes se muestran
- ✅ El diseño responsive funciona en móvil
- ✅ Las animaciones funcionan
- ✅ Los enlaces internos funcionan

## 🆘 Problemas Comunes

### Sitio muestra página en blanco:
- Verifica que subiste el contenido de `build/`, no la carpeta `build/`
- Revisa que el archivo `index.html` esté en la raíz

### Rutas no funcionan (Error 404):
- Asegúrate de tener el archivo `.htaccess` configurado

### Imágenes no cargan:
- Verifica que la carpeta `static/` se subió correctamente
- Revisa permisos de archivos en cPanel

### Estilos no se aplican:
- Verifica que los archivos CSS están en `static/css/`
- Limpia caché del navegador

## 📞 Soporte

Si tienes problemas, revisa:
1. Los logs de error en cPanel
2. La consola del navegador (F12)
3. Que todos los archivos se subieron correctamente

---

¡Tu sitio ITCOMDATA está listo para impresionar a tus clientes! 🎉