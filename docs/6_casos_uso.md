# Casos de Uso

## CU-01: Registrar una Venta
- **Actor:** Usuario/Vendedor.
- **Flujo:** El usuario busca productos en el POS, los agrega al carrito. Ingresa el nombre del cliente, selecciona método de pago y presiona "Completar Venta". El stock se reduce y la orden va al Historial.

## CU-02: Generar Deuda (Por Pagar)
- **Actor:** Usuario/Vendedor.
- **Flujo:** El usuario agrega artículos al carrito. Ingresa el nombre del cliente y en lugar de procesar pago, selecciona "Dejar por Pagar". Los productos se reducen del stock, y la orden se enlista en "Cuentas por Cobrar".

## CU-03: Pagar Deuda Pendiente
- **Actor:** Usuario/Vendedor.
- **Flujo:** El usuario accede a "Cuentas por Cobrar", busca al cliente en el listado, verifica el subtotal de artículos adeudos, y da click en liquidación total ("Pagar"). La deuda desaparece de la vista y pasa a formar el historial de ganancias en efectivo.

## CU-04: Agregar Producto Nuevo
- **Actor:** Usuario/Vendedor.
- **Flujo:** Desde 'Inventario', el usuario usa el botón "Nuevo Producto", rellena Nombre, Precio, Categoría y cantidad. El producto se vuelve visible instantáneamente en el panel general.
