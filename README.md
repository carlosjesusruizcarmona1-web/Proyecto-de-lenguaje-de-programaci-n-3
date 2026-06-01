# VentasApp - Sistema de Gestión de Ventas e Inventario Omnicanal

**VentasApp** es una solución de Punto de Venta (POS) y administración de inventarios multiplataforma de alto rendimiento, diseñada específicamente para operar de manera eficiente tanto en computadoras de escritorio (Desktop) como en teléfonos móviles (principalmente Android).

Desarrollada bajo la filosofía **Offline-first**, la aplicación garantiza una disponibilidad total del 100% sin requerir una conexión constante a internet, utilizando la base de datos local del dispositivo para persistir de manera segura todas las transacciones, inventarios y configuraciones.

---

## 📱 Soporte Multiplataforma (Desktop & Android)

La interfaz y lógica de negocio de la aplicación han sido estructuradas siguiendo patrones de adaptabilidad omnicanal avanzada:

*   **Computadoras (PC / Laptops):** Interfaz extendida y optimizada para pantallas anchas. Cuenta con una barra de navegación lateral fija que permite cambiar de módulos instantáneamente y realizar operaciones POS de gran volumen con comodidad usando teclado y mouse.
*   **Dispositivos Móviles (Android):** Diseño optimizado con enfoque táctil (touch-friendly). El menú lateral se colapsa automáticamente transformándose en un botón flotante dinámico y responsivo para maximizar el espacio de visualización en pantallas pequeñas.
*   **Empaquetado Nativo Android:** La aplicación está integrada con **Capacitor**, lo que permite compilar el código web y empaquetarlo como una aplicación Android nativa de alto rendimiento. Se incluye el instalador binario compilado listo para su instalación (**[VentasApp.apk](VentasApp.apk)**) en la raíz del proyecto.

---

## 🛠️ Stack Tecnológico y Arquitectura

La pila tecnológica ha sido seleccionada meticulosamente para asegurar velocidad, reactividad y robustez en entornos locales:

1.  **Frontend Core:** [React 19](https://react.dev/) + [Vite](https://vite.dev/). Aprovecha la renderización reactiva de React y los tiempos de compilación y hot-reloading ultra veloces de Vite.
2.  **Estilos y Temas:** [Tailwind CSS](https://tailwindcss.com/) + CSS Custom Properties. Diseño moderno con efectos de desenfoque de fondo (**Glassmorphism**) y transiciones fluidas.
3.  **Persistencia Local (Offline-first):** [Dexie.js](https://dexie.org/) (un wrapper robusto sobre **IndexedDB** de HTML5). Permite realizar consultas indexadas rápidas y transacciones seguras directamente en la base de datos interna del navegador o del Webview de Android.
4.  **Enrutamiento:** [React Router DOM v7](https://reactrouter.com/) para una navegación limpia en una sola página (SPA).
5.  **Integración Nativa:** [@Capacitor/Core](https://capacitorjs.com/) y `@Capacitor/Android` para la traducción de APIs web a llamadas de sistema nativas de Android.

---

## 🚀 Módulos y Funcionalidades Clave

### 1. Autenticación Local
*   Control de acceso de usuarios mediante registro e inicio de sesión local.
*   Los datos del usuario activo se validan y almacenan de forma segura en `localStorage` para persistir la sesión.

### 2. Gestión de Inventarios (CRUD Reactivo)
*   Panel interactivo de artículos que permite crear, leer, actualizar y eliminar (CRUD) productos en tiempo real.
*   Campos gestionados: Nombre del artículo, Stock disponible, Categoría y Precio unitario.
*   Actualizaciones reactivas: los cambios aplicados en el inventario se reflejan inmediatamente en todo el sistema.

### 3. Interfaz de Ventas / Terminal POS (Point of Sale)
*   Buscador dinámico de productos en formato de tarjetas visuales.
*   Carrito / Ticket virtual transaccional interactivo con control de límites de stock físico.
*   Configuración dinámica de método de pago (Efectivo, Transferencia, Tarjeta, etc.) y asignación de nombre del cliente para el recibo.
*   **Acción Dual de Finalización:**
    *   *Completar Venta:* Registra el pago inmediato y deduce el stock.
    *   *Dejar por Pagar (Fiado):* Registra la transacción a crédito, actualizando el stock y derivando el saldo pendiente al motor de cobranza.

### 4. Motor de Cobranza (Cuentas por Cobrar)
*   Registro y visualización de deudas pendientes asociadas a clientes específicos.
*   Detalle detallado de los artículos adquiridos a crédito bajo el estado de deudor.
*   Botón de liquidación rápida: al saldar la cuenta por cobrar, el monto se transfiere automáticamente a las ganancias formales del historial transaccional diario.

### 5. Historial de Ventas Diario y Estadísticas
*   Listado tabular cronológico de todas las ventas completadas.
*   Muestra el nombre del cliente, total de la compra, desglose de artículos, fecha de transacción y método de pago.
*   Indicador de **Ganancia Global Acumulada** que suma y proyecta los rendimientos financieros totales en tiempo real.

### 6. Tablón de Notas Post-it
*   Dashboard rápido para anotaciones operativas de la tienda.
*   Asignación procedimental de colores aleatorios para facilitar la priorización visual.
*   Persistencia de título, contenido y marca de tiempo.

---

## 🎨 Personalización de Temas Dinámicos

La aplicación cuenta con un contexto de tema (`ThemeContext`) que permite alternar instantáneamente entre 5 esquemas visuales prediseñados para adaptarse a diferentes entornos de trabajo y preferencias de iluminación:
1.  **Claro Minimalista:** Fondo luminoso con contrastes limpios.
2.  **Oscuro Moderno:** Ideal para entornos de baja luminosidad, reduciendo la fatiga visual.
3.  **Azul Tecnológico:** Enfoque corporativo y profesional.
4.  **Verde Orgánico:** Tonos relajantes inspirados en la naturaleza.
5.  **Púrpura Elegante:** Estilo premium y vibrante.

---

## 💻 Instrucciones de Instalación y Ejecución

### Requisitos Previos
*   Tener instalado [Node.js](https://nodejs.org/) (versión 18 o superior).

### 1. Clonar e Instalar Dependencias
Abre tu terminal y ejecuta los siguientes comandos:
```bash
git clone https://github.com/carlosjesusruizcarmona1-web/Proyecto-de-lenguaje-de-programaci-n-3.git
cd Proyecto-de-lenguaje-de-programaci-n-3
npm install
```

### 2. Ejecutar en Modo Desarrollo (Local)
Inicia el servidor local de desarrollo con Vite:
```bash
npm run dev
```
La terminal indicará la dirección local (por ejemplo, `http://localhost:5173`) para visualizar la aplicación en tu navegador web.

### 3. Compilar para Producción Web
Genera los archivos optimizados listos para su distribución:
```bash
npm run build
```
Los archivos estáticos se compilarán dentro de la carpeta `dist`.

### 4. Sincronizar y Ejecutar en Android (Capacitor)
Para sincronizar los cambios de la web con el proyecto nativo de Android:
```bash
# Copia la compilación a la carpeta de Android
npx cap sync
# Abre el proyecto de Android en Android Studio para depurar o generar una firma de APK
npx cap open android
```
*(Nota: Requiere tener configurado Android Studio en tu sistema).*
