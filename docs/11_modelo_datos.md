# Modelo de Datos

Las colecciones (o Tablas en Dexie/IndexedDB) contienen el siguiente esquema esencial (esquema sin esquema fijo, pero tipificado lógicamente):

## Colección: `productos`
- `id` (Autoincremental, PK)
- `nombre` (String)
- `precio` (Number)
- `stock` (Number)
- `categoria` (String)
- `timestamp_creado` (Date)

## Colección: `ventas` (Historial)
- `id` (Autoincremental, PK)
- `cliente` (String)
- `metodoPago` (String: "Efectivo", "Tarjeta", "Transferencia", "Pagado")
- `total` (Number)
- `articulos` (Array de objetos con los items comprados y su cantidad/precio)
- `fecha` (Date)

## Colección: `deudas` (Por Cobrar)
- `id` (Autoincremental, PK)
- `cliente` (String)
- `totalPendiente` (Number)
- `articulos` (Array de productos comprados)
- `fechaCreacion` (Date)
- `estado` (String: "pendiente", "pagado")

## Colección: `notas`
- `id` (Autoincremental, PK)
- `titulo` (String)
- `contenido` (String)
- `color` (String - Color HEX)
- `fecha` (Date)
