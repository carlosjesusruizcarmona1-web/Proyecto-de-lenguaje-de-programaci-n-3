# Requerimientos Funcionales

1. **RF-01: Autenticación.** El sistema debe permitir crear y usar credenciales almacenadas localmente para acceder al panel.
2. **RF-02: Gestión de Inventario.** El sistema debe permitir el mantenimiento de productos (Crear, Editar, Eliminar) incluyendo nombre, stock, categoría, precio y divisa.
3. **RF-03: Punto de Venta (POS).** El sistema debe permitir armar una canasta de productos (ticket de venta), validando el stock disponible.
4. **RF-04: Transacciones al Contado.** El sistema debe procesar ventas completadas descontando stock y registrando en el historial.
5. **RF-05: Cuentas por Cobrar.** El sistema debe permitir registrar una deuda asignada a un cliente, sin incrementar el ingreso en caja, pero descontando el stock.
6. **RF-06: Liquidación de Deudas.** El sistema debe permitir marcar una cuenta por cobrar como "Pagada", pasando el monto a los ingresos oficiales del historial.
7. **RF-07: Historial Diarios.** El sistema debe mostrar el registro de todas las ventas completadas y totalizar las ganancias.
8. **RF-08: Bloc de Notas.** El sistema debe incluir una pizarra digital ("post-its") con títulos y descripciones, y un generador aleatorio de colores.
