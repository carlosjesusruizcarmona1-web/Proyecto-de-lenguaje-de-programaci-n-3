# Arquitectura General

## Tipo de Aplicación
Progressive Web App (PWA) de una sola página (SPA).

## Capas y Componentes
1. **Frontend / Presentación:**
   - Framework: React.js
   - Herramienta de compilación: Vite.js
   - Estado: React Context API o hooks locales `useState`/`useReducer`.
   - Estilizado y UI: Tailwind CSS.

2. **Capa Intermedia / Adaptador nativo:**
   - CapacitorJS para enlazar e interactuar con webviews en dispositivos móviles Android (`capacitor.config.js` y plataforma Android agregada).

3. **Backend Local (Almacenamiento):**
   - Dexie.js sirviendo como ORM/Wrapper hacia IndexedDB en el navegador o webview del dispositivo. Todas las tareas de I/O de bases de datos ocurren de forma local sin requerir un servidor Node.js/Express.
