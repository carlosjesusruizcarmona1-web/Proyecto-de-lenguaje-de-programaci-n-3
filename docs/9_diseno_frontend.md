# Diseño del Frontend

## Layout Estructural
- **Menú Lateral (Sidebar):** Ubicado a la izquierda o en un cajón lateral que aloja enlaces a: POS, Inventario, Deudas, Historial, Notas y Ajustes.
- **Área Central (Main Content):** Contenedor principal donde referencian los componentes y se enrutan las vistas.
- **Theme Switcher:** Herramienta accesible globalmente a través del Context API, permitiendo la conmutación entre los temas (Claro, Oscuro, Azul, Verde, Púrpura).

## Patrones de Diseño de UI
- **Glassmorphism:** Uso intensivo de fondos de tarjetas semiconvidentes (`backdrop-blur`, transparencias de fondos) sobre un fondo o imagen predeterminada por CSS global variables (`bg-glass`).
- **Cards y Cuadriculas:** Uso de Grid para organizar productos y visualizarlos cómodamente de la forma en la que una app móvil lo haría.
