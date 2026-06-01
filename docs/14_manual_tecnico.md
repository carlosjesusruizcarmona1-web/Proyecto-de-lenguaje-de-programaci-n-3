# Manual Técnico

## Configuración del Entorno de Desarrollo
Para compilar y trabajar sobre el diseño base, es necesario contar con NodeJS (v18+)

1. **Instalar Dependencias:** 
   Estando en el directorio principal de `/VentasApp` correr:
   `npm install`
2. **Levantar el Servidor de Pruebas PWA:**
   `npm run dev`
   Abre [http://localhost:5173] en tu navegador de preferencia.
3. **Compilación y Construcción para Producción:**
   `npm run build`
   Esto procesará el framework de React optimizado hacia la carpeta local `/dist`.
4. **Android APK - Despliegue Nativo:**
   Necesitas el JDK de Android 17 y Android Studio instalados.
   - Sincronizar Assets a Capacitor: `npx cap sync android`
   - Abrir el proyecto en Android Studio: `npx cap open android`
   - Generar la Build (`app-release.apk`) desde la IDE.

## Tecnologías Críticas
- React.js + Context API.
- Tailwind CSS 3.x
- Dexie.js 3.x (Offline Storage)
- Capacitor / vite-plugin-pwa.
