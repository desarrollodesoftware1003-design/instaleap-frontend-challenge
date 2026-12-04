# Bitácora de desarrollo

## 1. Enfoque del desarrollo

Organicé el desarrollo por etapas, comenzando por la configuración del workspace, la construcción de los componentes, la integración con la API y, finalmente, el diseño visual y la documentación.

Mi objetivo fue construir componentes que pudieran utilizarse fuera de la aplicación demo, evitando dependencias directas con los datos de Rick and Morty.

## 2. Retos y soluciones

### Configuración del entorno

Durante la configuración inicial, PowerShell no reconocía el comando `ng`, lo que impedía utilizar Angular CLI.

Revisé la configuración del entorno hasta conseguir ejecutar los comandos necesarios para crear el workspace, la librería y la aplicación demo.

También configuré Tailwind CSS v3, teniendo en cuenta que la prueba especificaba esta versión.

### Integración de la librería con la aplicación

Durante el desarrollo necesitaba compilar la librería para que los cambios realizados en los componentes estuvieran disponibles en la aplicación demo.

Utilicé el comando `ng build ui-lib --watch` para automatizar la compilación durante el desarrollo y mantener la aplicación ejecutándose en una terminal independiente.

### Carga inicial de los personajes

Uno de los inconvenientes que encontré fue ejecutar correctamente la primera consulta a la API al iniciar la aplicación.

Inicialmente tuve dificultades para acceder al servicio desde el constructor. Corregí la llamada utilizando la instancia del servicio para ejecutar el método `cargarPersonajes()`.

De esta manera, la aplicación puede mostrar los personajes desde su carga inicial sin esperar una interacción del usuario.

### Control de peticiones HTTP

Al manejar diferentes recursos y filtros, identifiqué la posibilidad de que varias peticiones estuvieran activas al mismo tiempo.

Para evitar que una respuesta anterior sobrescribiera la información del recurso seleccionado, incorporé la cancelación de la suscripción anterior antes de realizar una nueva petición.

Inicialmente apliqué esta solución a personajes y después extendí el mismo comportamiento a episodios y ubicaciones.

### Comunicación entre componentes

Durante la integración de los botones con la tabla, utilicé inicialmente el evento `click` en lugar del output personalizado `clicked`.

Corregí la vinculación de los eventos para respetar la API pública del componente Button.

La tabla recibe la interacción y emite `actionTriggered` con el tipo de acción y el registro correspondiente. El componente padre se encarga de interpretar el evento.

### Tabla reutilizable

Uno de los retos fue mostrar registros con estructuras diferentes utilizando una sola tabla.

Utilicé un tipo genérico y una definición de columnas independiente de los datos. Esto permite seleccionar las propiedades que se desean mostrar sin incorporar condiciones específicas de personajes, episodios o ubicaciones dentro de la librería.

Para acceder a los valores de cada registro, utilicé `unknown` en lugar de `any`, manteniendo las comprobaciones de TypeScript.

### Organización de los modales

Al mostrar todos los campos de los registros, encontré que algunos personajes, episodios y ubicaciones tenían listas extensas de elementos asociados.

Organicé la información por secciones y limité la altura de estas listas mediante desplazamiento interno.

También incorporé mensajes para los campos sin información y las listas vacías.

Durante la modificación de las plantillas tuve errores en el cierre de algunas etiquetas y condiciones de Angular. Revisé la estructura de los bloques hasta corregirlos.

### Adaptación a dispositivos móviles

Durante las pruebas responsive observé que los botones Ver y Eliminar quedaban fuera del área visible de la tabla.

Decidí mantener fija la columna de acciones mediante `position: sticky`, conservando el desplazamiento horizontal para consultar las demás columnas.

También ajusté el ancho de esta columna para mantener los botones uno al lado del otro, como en la versión de escritorio.

### Pruebas unitarias

Durante la ejecución de las pruebas encontré un error de tipado en el archivo table.spec.ts, debido a que la prueba generada inicialmente no contemplaba el tipo genérico de Table.

Corregí las declaraciones utilizando `Table<unknown>`, ya que la prueba de creación del componente no requiere una estructura de datos específica.

Después de realizar este ajuste, ejecuté nuevamente las pruebas y obtuve 10 resultados satisfactorios, incluyendo las pruebas de comportamiento del componente Button.


## 3. Decisiones de diseño

Elegí una interfaz oscura con verde lima como color principal, tomando como referencia los portales y la ambientación tecnológica de Rick and Morty.

Preferí mantener un diseño limpio, sin elementos decorativos que distrajeran de la consulta de información.

Para los estados de carga utilicé indicadores visuales y skeletons. Los estados de error y ausencia de resultados tienen mensajes diferenciados para que el usuario pueda identificar lo que está ocurriendo.

También decidí mantener los componentes visuales separados de la lógica específica de la aplicación.


## 4. Uso de inteligencia artificial

Utilicé ChatGPT como herramienta de apoyo durante el desarrollo para aclarar dudas técnicas, evaluar alternativas de implementación y revisar aspectos del código.

A continuación, se presentan algunas de las consultas realizadas, reformuladas para facilitar su lectura, junto con las decisiones tomadas a partir de las sugerencias recibidas.

### 4.1. Identidad visual

**Consulta:**

¿Qué combinaciones de colores y estilos visuales podría utilizar para desarrollar una interfaz moderna inspirada en Rick and Morty, manteniendo una buena legibilidad y coherencia entre los componentes?

**Qué acepté y por qué:**

Tomé como referencia una paleta oscura con acentos en verde lima, ya que estos colores se relacionan con la ambientación de la serie y permiten destacar los elementos interactivos.

**Qué modifiqué o descarté:**

Descarté propuestas con elementos decorativos demasiado grandes y opté por una interfaz más sencilla, dando prioridad a los filtros, la tabla y la información de los registros.

### 4.2. Manejo de peticiones HTTP

**Consulta:**

¿Cómo puedo evitar que una petición HTTP anterior interfiera con los datos de una nueva consulta cuando el usuario cambia rápidamente de recurso o filtro?

**Qué acepté y por qué:**

Incorporé el uso de `Subscription` para cancelar la suscripción anterior antes de iniciar una nueva petición. Esto evita que una respuesta anterior actualice los datos cuando el usuario ya ha seleccionado otro recurso.

**Qué modifiqué:**

Adapté la solución a los métodos existentes del servicio, conservando la gestión de estado mediante Signals.

### 4.3. Tipado genérico de la tabla

**Consulta:**

¿Cómo puedo acceder a las propiedades de un registro genérico mediante claves dinámicas en TypeScript, manteniendo el tipado estricto y evitando el uso de any?

**Qué acepté y por qué:**

Utilicé `Record<string, unknown>` para acceder a las propiedades de los registros después de comprobar que el dato fuera un objeto válido y que la propiedad existiera.

**Qué modifiqué:**

Adapté la solución al método `obtenerValor()`, manteniendo la tabla independiente de las interfaces específicas de personajes, episodios y ubicaciones.

### 4.4. Flujo de trabajo durante el desarrollo

**Consulta:**

¿Cómo puedo mantener actualizada una librería de Angular mientras desarrollo la aplicación que la consume, sin tener que compilarla manualmente después de cada modificación?

**Qué acepté y por qué:**

Utilicé el comando `ng build ui-lib --watch`, manteniendo la aplicación demo en ejecución desde una terminal independiente.

Esto facilitó la revisión de los cambios realizados en los componentes durante el desarrollo.

**Qué modifiqué o descarté:**

No fue necesario realizar modificaciones adicionales, ya que el modo watch se ajustaba a la estructura del workspace.

## 5. Alcance de la implementación

La aplicación permite consultar los tres recursos de la API, filtrar personajes por estado y visualizar la información detallada de los registros.

La acción de eliminar emite el evento correspondiente y solicita confirmación al usuario. No se realiza una eliminación real de los registros.

## 6. Verificación final

Antes de finalizar el desarrollo, realicé pruebas funcionales para comprobar el cambio de recursos, el filtrado de personajes, la visualización de detalles y los estados de carga, error y ausencia de resultados.

También revisé el comportamiento de la interfaz en dispositivos móviles y de escritorio.

Verifiqué la compilación de ambos proyectos mediante los comandos:

- `ng build ui-lib`
- `ng build demo-app`

Ambas compilaciones finalizaron correctamente, sin errores ni advertencias reportadas.

Revisé la configuración de TypeScript para confirmar que el modo estricto estuviera habilitado y realicé una búsqueda en los archivos TypeScript para comprobar que no hubiera usos explícitos de `any`.

Las pruebas de los estados visuales se realizaron de forma manual, utilizando valores temporales que posteriormente fueron retirados para conservar el funcionamiento normal de la aplicación.

## Despliegue en Netlify

Decidí desplegar la aplicación en Netlify para facilitar su acceso y evaluación sin necesidad de instalar el proyecto localmente.

Durante el primer despliegue encontré un inconveniente debido a que Netlify seleccionaba automáticamente ui-lib como proyecto principal.

Para solucionarlo, configuré la variable de entorno ANGULAR_PROJECT con el valor demo-app y establecí el comando de compilación para construir primero la librería y después la aplicación.

También configuré la misma versión de Node.js utilizada durante el desarrollo local (24.18.0).

Después de realizar estos ajustes, el despliegue se completó correctamente.