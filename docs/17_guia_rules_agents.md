# Guía de uso de Rules y Agents

Esta sección es utilizada como prompt directriz (System Rules) para futuros Agentes IA (ej: Antigravity/Gemini) o plataformas integradas que busquen mantener el código.

## Principios Base (Reglas del Proyecto)
1. **No Backend Cloud por defecto:** Todos los "APIS" y gestores de guardado deben inyectarse mediante Dexie.js y nunca como llamadas `fetch` externas si el requerimiento no dicta explicitamente "Cloud Sync".
2. **Tailwind con CSS Puro:** Para mantener el Glassmorphism robusto sin impactar performance, preferir TailwindCSS utility classes apoyadas por variables globales en `index.css`. No instale otras librerías de componentes (ej: MUI, Bootstrap) sin aprobación.
3. **El Estado Global:** El uso de Redux está PROHIBIDO por el tamaño actual de la app. Utilizar el nativo `React Context API`.

## Workflow de Agentes de Desarrollo IA
Si se requiere implementar un cambio estructural (por ejemplo: cambiar facturas fiscales):
1. El agente debe primero evaluar impacto en: Historial de Ventas, Contexto de Temas y DexieDB.
2. Si el agente va a reconstruir base de datos a una versión superior con indexados diferentes en IndexedDB usando Dexie, `DEBERÁ DOCUMENTAR` el `upgrade()` en los changelogs para no re-escribir y destrozar bases de datos antiguas en produccion. 
3. El Agente tiene PROHIBIDO editar configuraciones fundamentales de la PWA (ej: `vite.config.js`) salvo instrucción manual concreta del Lead Developer para evitar corrupturas de manifest o service workers mal cacheados en las releases.
