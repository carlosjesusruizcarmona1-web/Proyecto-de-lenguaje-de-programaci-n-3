# API e Interfaces

La conectividad de esta versión de VentasApp no involucra una API REST o GraphQL tradicional. Todo reside de forma local. 

Sin embargo, las interfaces internas incluyen:

## Servicio DB Local (Database Wrapper)
`db.js` exporta un objeto conectado de base de datos con los siguientes métodos subyacentes:
- `db.productos.add({ ...producto })`
- `db.productos.update(id, { ...productoActualizado })`
- `db.productos.delete(id)`
- `db.ventas.add({ ...venta })`

## Transaccionalidad
Las reglas exigen transacciones controladas para evitar pérdidas de datos o asincronías fatales (ej. vender más de lo que hay):
```javascript
db.transaction('rw', db.productos, db.ventas, async () => {
    // 1. Validar que stock >= requerido
    // 2. Reducir el stock del producto
    // 3. Crear el registro en devoluciones/ventas
});
```
