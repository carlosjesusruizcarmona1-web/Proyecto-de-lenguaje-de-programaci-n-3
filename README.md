# App Envíos (Beta) - Sistema de Cálculo de Rutas y Tarifas

**App Envíos** es una aplicación web interactiva diseñada para la optimización de logística y entrega, permitiendo el cálculo automatizado de tarifas de envíos mediante geolocalización, trazado de rutas en tiempo real y conversión dinámica de divisas. 

Desarrollada bajo una arquitectura SPA (Single Page Application) moderna, la plataforma ofrece una experiencia de usuario fluida y receptiva, optimizada tanto para entornos de escritorio como para dispositivos móviles y entornos Android.

---

## 📱 Soporte Multiplataforma (Desktop & Android Mobile)

La aplicación ha sido diseñada aplicando principios de diseño adaptativo (**Responsive Web Design**), garantizando total compatibilidad y usabilidad en:
- **Computadoras y Laptops (Desktop):** Interfaz extendida que aprovecha las pantallas anchas para una visualización simultánea del mapa interactivo y los paneles de control.
- **Dispositivos Móviles (Android / iOS):** Diseño móvil optimizado ("mobile-first") con menús colapsables y controles táctiles amigables, ideal para su ejecución en navegadores móviles o empaquetado como aplicación híbrida (PWA / WebView).

---

## ✨ Características Principales

*   **Ruteo Geoespacial Interactivo:** Integración de mapas dinámicos con capacidad de búsqueda, trazado de trayectorias óptimas y cálculo automático de distancia en kilómetros.
*   **Modo de Entrada Manual:** Flexibilidad para introducir distancias manualmente en caso de limitaciones de red o rutas fuera de cobertura del mapa.
*   **Conversor de Divisas en Tiempo Real:** Actualización de tasas de cambio (USD, EUR) mediante llamadas asíncronas a APIs externas, facilitando la tarificación en múltiples monedas.
*   **Calculadora de Tarifas Avanzada:** Motor de cálculo que procesa la distancia recorrida y las tasas de cambio activas para generar un desglose detallado del costo del envío.
*   **Interfaz Adaptable (Modo Claro / Oscuro):** Alternancia de temas a nivel global mediante variables CSS dinámicas para reducir la fatiga visual según las condiciones de iluminación del entorno.

---

## 🛠️ Stack Tecnológico

La plataforma está construida utilizando tecnologías frontend de alto rendimiento:

-   **Biblioteca Principal:** [React 19](https://react.dev/) (para la gestión declarativa del estado de la interfaz).
-   **Herramienta de Construcción:** [Vite 8](https://vite.dev/) (servidor de desarrollo ultra rápido y compilador optimizado).
-   **Mapeo y GIS:** [Leaflet](https://leafletjs.com/) y [React-Leaflet](https://react-leaflet.js.org/) (renderizado interactivo de mapas vectoriales).
-   **Motor de Ruteo:** [Leaflet Routing Machine](http://www.liedman.net/leaflet-routing-machine/) (trazado de caminos y cálculo de rutas).
-   **Consumo de API:** [Axios](https://axios-http.com/) (peticiones HTTP seguras para obtener tasas de cambio).
-   **Conjunto de Iconos:** [Lucide React](https://lucide.dev/) (iconografía limpia e interactiva).
-   **Estilos:** Vanilla CSS moderno (uso intensivo de CSS Grid, Flexbox y Custom Properties para un diseño responsivo sin dependencias externas).

---

## 🚀 Instalación y Despliegue Local

Sigue estos pasos para levantar el entorno de desarrollo localmente:

### Requisitos Previos

Asegúrate de tener instalado [Node.js](https://nodejs.org/) (versión 18 o superior recomendada).

### 1. Clonar el repositorio
```bash
git clone https://github.com/carlosjesusruizcarmona1-web/Proyecto-de-lenguaje-de-programaci-n-3.git
cd Proyecto-de-lenguaje-de-programaci-n-3
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Ejecutar en modo desarrollo
```bash
npm run dev
```
Abre tu navegador en la dirección local indicada por la terminal (usualmente `http://localhost:5173`).

### 4. Compilación para producción (Web y Android Webview)
Para generar los archivos estáticos listos para producción o para ser empaquetados en un contenedor Android (como Cordova o Capacitor):
```bash
npm run build
```
Los archivos optimizados se generarán en la carpeta `dist`.
