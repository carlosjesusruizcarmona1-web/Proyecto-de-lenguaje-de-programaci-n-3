# Diseño del Backend

*Nota: La arquitectura empleada es "Offline-First de cliente-pesado" por lo que los procesos de "backend" y base de datos de control de persistencia se ejecutan en su totalidad dentro del gestor local del navegador/webview.*

## Base de Datos (IndexedDB)
Toda la lógica de capa de acceso a datos se implementa mediante `Dexie.js`, en un archivo central llamado usualmente `src/db/database.js`.

### Inicialización `VentasAppDB`
- Se declaran las tiendas de objetos (Object Stores) simulando tablas de base de datos relacionales:
  `productos`, `ventas`, `deudas`, `notas`, `configuración`.
- Se realizan transacciones asíncronas (`db.transaction()`) al procesar ventas para reducir stock y guardar el ticket del historial simultáneamente y garantizar consistencia transaccional.
