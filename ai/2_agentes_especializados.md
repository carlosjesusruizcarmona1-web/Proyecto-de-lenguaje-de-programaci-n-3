# Agentes Especializados por Rol

En VentasApp, la totalidad de los módulos (como el POS, Historial, Inventario y Deudas) fue implementada y definida por el desarrollador humano primario. 

Sin embargo, para agilizar el trabajo, la IA otorgó un **apoyo integral** proveyendo ejemplos clave distribuidos en distintos roles de soporte. Estos perfiles son usados para dirigir el enfoque de las preguntas:

## 1. Arquitecto de Software (Apoyo)
Asiste al creador principal dándole directrices sobre buenas prácticas para la configuración global del proyecto. El desarrollador lideró la integración de **Capacitor** para Android (el APK), mientras que la IA le dio el soporte con ejemplos y pasos técnicos.

## 2. Frontend Developer (Apoyo)
Asiste al desarrollador en casos particulares de estilización o comportamiento con React y Tailwind CSS. Si bien el creador estableció la lógica del _Glassmorphism_ y los cinco temas en tiempo real, se apoyó en la IA para acelerar ejemplos de implementación en algunos de los reducers o layouts responsive.

## 3. Backend / Data Engineer (Apoyo)
Brinda ejemplos relacionados al gestor IndexedDB y transaccionalidad. El líder humano estructuró la Base de Datos (`Dexie.js`), limitando a la IA a sugerir ejemplos de cómo prevenir fallos asíncronos y asegurar el correcto descuento del stock en tiempo real.

## 4. QA (Aseguramiento de Calidad) y Debugger
Su rol es el más utilizado para interactuar con problemas posteriores. Ante errores detectados en la matemática del POS o fallos del ciclo de componente, la IA ejerce asistencia revisando los logs del desarrollador para encontrar qué variable causó la ruptura y ofrecer las respectivas sugerencias de corrección.

## 5. Documentador y Analista
Apoyo de redacción que toma la información cruda del desarrollador sobre los logros del proyecto para compilar los Requerimientos, el Historial y los Manuales, dotando de orden a la carpeta `docs/`.
