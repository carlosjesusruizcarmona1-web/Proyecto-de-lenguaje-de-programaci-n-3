# Bitácora de Avances y Procesos

Este documento detalla todos los procesos, actualizaciones y Sprints que se han llevado a cabo durante el ciclo de vida del desarrollo de la **Aplicación de Gestión de Ventas e Inventario Omnicanal**.

## Fase Inicial: Construcción de la Base Estructural
- Se desarrolló inicialmente la base general de la aplicación sin funciones específicas.
- Se implementaron las pantallas principales, la navegación y las funciones lógicas matemáticas subyacentes para comprobar cómo el sistema calculaba los valores.
- **Tecnologías implementadas:** Configuración de Vite, React, TailwindCSS y Dexie.js (Base de datos local IndexedDB).

## Fase Secundaria: Integración y Versiones Sucesivas
- Una vez consolidada la base técnica y visual, se procedió a agregar implementaciones modulares a través de varias versiones.
- Todas las funcionalidades se fueron perfeccionando realizando pruebas concurrentes tanto en el entorno web (PWA) como construyendo y testeando el instalador APK nativo.

---

## Desglose Histórico por Sprints y Procesos Realizados

### Sprint 1: Fundación, Pruebas Conceptuales y UI Base
- [x] **Configuración del entorno:** Vite + React.
- [x] **Soporte PWA:** Integración de `vite-plugin-pwa` para permitir la instalación de la aplicación en escritorio y móviles.
- [x] **Estilización Base:** Integración de TailwindCSS.
- [x] **Sistema de Multitemas:** Implementación de Variables CSS y Context API para soportar 5 temas dinámicos (Claro Minimalista, Oscuro Moderno, Azul, Verde, Púrpura).
- [x] **Diseño UI:** Aplicación de patrones de Glassmorphism.
- [x] **Navegación:** Maquetado de Menú de Navegación (Sidebar) responsive, colapsable a botón flotante en móviles.

### Sprint 2: Backend Offline & Módulos Administrativos
- [x] **Base de Datos:** Establecimiento de Dexie.js para soporte Offline-first.
- [x] **Módulo de Inventario:** Maquetación e implementación de CRUD Completo (Crear, Leer, Editar, Eliminar productos con Nombre, Stock, Categoría y Precio Unitario).
- [x] **Tablón de Notas:** Creación de funcionalidad tipo post-it con colores aleatorios, título, descripción y marca de tiempo.

### Sprint 3: Motor Transaccional, POS e Historial
- [x] **Interfaz POS (Punto de Venta):** Maquetación del tablero integrando el buscador de productos en vista de cards.
- [x] **Ticket Virtual Transaccional:** Sistema interactivo para ajustar cantidades respetando los límites del stock del inventario.
- [x] **Procesamiento de Pagos:** Selector de Método de pago y asignación de nombre de cliente al formato del recibo.
- [x] **Acción Dual de Venta:** Flujo lógico para "Completar Venta" (Contado) y "Dejar por Pagar" (Crédito). Reducción de stock al procesar operaciones.
- [x] **Módulo de Historial de Ventas:** Vista global de transacciones (Diarias/Semanales) con indicador numérico para la ganancia global acumulada en base a pagos inmediatos.

### Sprint 4: Motor de Cobranza y Cuentas por Cobrar
- [x] **Gestión de Deudas:** Listado de clientes con deudas "pendientes" (incluyendo fecha, nombre y total).
- [x] **Detalles de Deuda:** Visualización detallada de los artículos asociados a cada deuda.
- [x] **Liquidación:** Funcionalidad para liquidar totalmente la deuda, moviendo los fondos a las ganancias formales del historial.

### Sprint 5: Refinamiento de UX, Cálculo y Tasa de Cambio
- [x] **Multimoneda / Tasa de Cambio:** Implementación de funcionalidad para anular/sobrescribir manualmente la tasa de cambio de divisas.
- [x] **Corrección de Cálculos:** Resolución de errores matemáticos en los totales del POS y el historial de ventas.
- [x] **Estabilización de UI en POS:** Reestructuración de componentes de búsqueda y visualización de divisas. Se implementó un enfoque basado en "overlays" (capas flotantes/absolutas) para las secciones colapsables, evitando así que desplacen la cuadrícula de productos principal, asegurando una experiencia responsiva.

### Sprint 6: Empaquetamiento y Despliegue (Mobile & Web)
- [x] **Wrapper Móvil:** Importación hacia Capacitor para encapsulamiento en Android/iOS.
- [x] **Build Android:** Entregable nativo (App Release APK) comprobando la estabilidad del hardware local.
- [x] **Build Web/Desktop:** Código final compilado para ejecución PWA y Desktop.
- [x] **Documentación Técnica:** Compilación y actualización exhaustiva de toda la documentación (Manual Técnico, Manual de Usuario, PDR, Bitácoras, etc.) para la versión final del proyecto.

---

### Registro Cronológico de Procesos Clave Recientes
- **Refinación del POS:** Se solucionó el problema del *layout shift* (desplazamiento del diseño) en el Punto de Venta causado por el buscador y la tasa de cambio.
- **Gestión de Deudores:** Se completó exitosamente la lógica para "pagar deuda" que transfiere el estado de "pendiente" a una venta concretada en el Historial.
- **Tasa de Cambio Manual:** El sistema ahora permite al cajero/usuario especificar la tasa de cambio en el momento, vital para negocios donde la tasa fluctúa diariamente.
- **Estabilidad de Builds:** Se realizaron las pruebas finales de compilación de Capacitor, validando el correcto uso de Dexie.js dentro del entorno Android sin conexión.
