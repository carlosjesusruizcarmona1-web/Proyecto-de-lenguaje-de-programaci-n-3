# Instrucciones Reutilizables (Prompts Base)

Las siguientes instrucciones predefinidas sirven para pedir asistencia a la IA en su rol secundario de apoyo integral sin desviar el flujo de trabajo del desarrollador principal.

## 1. Para Asistencia en Análisis y Lógica
> "Como creador del proyecto te proporciono la siguiente idea: [EXPLICACIÓN]. Actuando desde un rol deAnalista de Apoyo, dame ejemplos u orientaciones sobre posibles casos de uso. Recuerda: mi objetivo final sigue la estructura Offline-First. Pregúntame si necesitamos aclarar algún punto."

## 2. Para Apoyo en Ejemplos de Frontend/Componentes
> "Actúa como Asistente de Desarrollo Frontend. Estoy construyendo el módulo [COMPONENTE]. Mi diseño contempla React y Tailwind bajo Capacitor. Basándote en esto, provéeme de ejemplos limpios de código de cómo encajarías la UI para integrarla luego yo mismo. Espera mis pautas antes de cualquier intento de sobrescribir archivos localmente."

## 3. Para Ayuda en Corrección de Errores (Debugging)
> "Estoy experimentando el siguiente error en consola: '[ERROR]'. Tu rol ahora es ser un QA Debugger secundario. Revisando que la aplicación funciona con bases de datos indexadas en local (Dexie), dame un vistazo analítico y proponme qué área lógica puede estar reventando el problema. Ofréceme una posible corrección pero recuerda pedir permiso antes de sugerir el cambio de línea completo."

## 4. Para Formateo de Documentación
> "Como Asistente Documentador, toma la siguiente lista cruda de avances que acabo de desarrollar y unifica la información para actualizar el 'Manual Técnico' (o bitácora). Bríndame un borrador inicial y espera mi confirmación."
