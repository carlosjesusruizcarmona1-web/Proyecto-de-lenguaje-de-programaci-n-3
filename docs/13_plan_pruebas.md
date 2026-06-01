# Plan de Pruebas

## Escenarios de Pruebas Manuales (Q&A)

### TC-01: Gestión de Inventario
- Insertar un producto con todos los campos. Verificar en la lista.
- Editar el precio y guardarlo.
- Eliminar el producto.

### TC-02: Pruebas de Transacción POS (Flujo Feliz)
- Seleccionar producto del inventario disponible.
- Ingresar método de pago y nombre de cliente (opcional).
- Presionar "Completar Venta".
- Verificar registro en Pantalla Historial de Ganancias.
- Verificar producto en el inventario restó las cantidades compradas.

### TC-03: Pruebas Límite (Stock Cero)
- Vender toda la cantidad de X producto hasta llegar a stock 0.
- El POS debe alertar el error o bloquear la opción a añadir una nueva unidad al carrito.

### TC-04: Transición a Cuentas por Cobrar
- Tomar un producto en POS, escoger "Añadir a cuenta pendiente. Dejar por Pagar".
- Verificar que el historial de Ventas ("ingresos reales") NO aumentó.
- Verificar que en el tablero de "Deudas" aparea la cuenta de dicho cliente.
- Ejecutar "Pagar" dentro de ese ticket de Deuda.
- Validar que ingresó de forma monetaria en el Historial principal con el método de pago especificado.
