# Reglas de Negocio

- **RN-01:** No se puede completar ninguna venta ni dejar a crédito si la cantidad solicitada excede el valor existente de inventario del producto (`stock`).
- **RN-02:** Los precios siempre deben ser mayores a cero para artículos válidos, a menos de estar aplicando un descuento completo explícito de sistema o cupones.
- **RN-03:** Una "Cuenta por Cobrar" sólo se considera ingreso cuando cambia de estado a "Pagada". Antes de la cancelación, representa una salida de mercadería pero sin impacto positivo en caja (dinero en mano).
- **RN-04:** El aplicativo maneja la obtención global de cálculos usando una moneda base configurable y permitiendo ver equivalencias en otras monedas locales si se dispone de una tasa de cambio (módulo de múltiples monedas activo).
- **RN-05:** Las ventas en el historial, una vez confirmadas, restan del inventario general y de manera irreversible limitan de forma atómica el stock disponible.
