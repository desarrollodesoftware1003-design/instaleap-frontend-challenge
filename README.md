# UI Component Library — Rick & Morty Explorer

## Descripción

Librería de componentes reutilizables desarrollada con Angular y TypeScript, acompañada de una aplicación demo que consume la API de Rick and Morty.

El proyecto busca separar los componentes visuales de la lógica de negocio, permitiendo utilizarlos en diferentes contextos sin depender de una fuente de datos específica.

La aplicación permite consultar personajes, episodios y ubicaciones, filtrar personajes por estado y visualizar la información detallada de cada registro.

## Demo en línea

La aplicación se encuentra desplegada en Netlify.

[Acceder a Rick & Morty Explorer](https://instaleap-rick-morty-explorer.netlify.app)

## Tecnologías utilizadas

- Angular
- TypeScript en modo estricto
- Angular Signals
- Tailwind CSS v3
- RxJS
- Rick and Morty API

## Arquitectura del proyecto

El workspace está dividido en dos proyectos:

```text
projects/
├── ui-lib/
│   └── src/
│       ├── lib/
│       │   ├── button/
│       │   ├── card/
│       │   ├── select/
│       │   └── table/
│       └── public-api.ts
└── demo-app/
    └── src/
        └── app/
```
 
### ui-lib

Contiene los cuatro componentes reutilizables: Button, Card, Select y Table.

Los componentes son standalone, utilizan ChangeDetectionStrategy.OnPush y se comunican mediante input(), output() y model().

La librería utiliza el prefijo `ui-` en sus selectores y expone sus componentes e interfaces públicas desde `public-api.ts`.

### demo-app

Consume los componentes de la librería y se encarga de la lógica específica de la aplicación.

Las peticiones HTTP y el estado de los recursos se gestionan desde un servicio mediante Signals. Los componentes de la librería no realizan peticiones directamente ni conocen la estructura de la API.

## Instalación y ejecución

### Requisitos

- Node.js en una versión compatible con Angular.
- npm.
- Conexión a internet para consultar la API.

Desde la raíz del proyecto, instalar las dependencias:

```bash
npm install
```

Compilar la librería:

```bash
npx ng build ui-lib
```

Ejecutar la aplicación demo:

```bash
npx ng serve demo-app
```

Abrir en el navegador:

http://localhost:4200

### Desarrollo de la librería

Para trabajar sobre los componentes sin compilar manualmente después de cada cambio, ejecutar:

```bash
npx ng build ui-lib --watch
```

En otra terminal, mantener la aplicación demo en ejecución:

```bash
npx ng serve demo-app
```

## Componentes de la librería

Los componentes pueden importarse desde la API pública:

```typescript
import { Button, Card, Select, Table } from 'ui-lib';
```

El componente consumidor debe incluir los componentes que necesite en su arreglo de imports

### Button — ui-button

Botón reutilizable con variantes visuales, tamaños y estados de interacción.

| Nombre | Tipo de API | Tipo de dato | Valor inicial |
|---|---|---|---|
| label | Input | string | '' |
| variant | Input | 'primary' \| 'secondary' \| 'danger' | 'primary' |
| size | Input | 'sm' \| 'md' \| 'lg' | 'md' |
| disabled | Input | boolean | false |
| loading | Input | boolean | false |
| clicked | Output | void | — |

Cuando loading está activo, el botón muestra un indicador de carga y bloquea la interacción.

Ejemplo de uso:

```html
<ui-button
  label="Guardar"
  variant="primary"
  size="md"
  (clicked)="guardar()">
</ui-button>
```

### Card — ui-card

Contenedor que permite organizar información y proyectar contenido personalizado mediante ng-content.

| Nombre | Tipo de API | Tipo de dato | Valor inicial |
|---|---|---|---|
| title | Input | string | '' |
| subtitle | Input | string \| null | null |
| elevation | Input | 'flat' \| 'raised' \| 'outlined' | 'flat' |
| headerClicked | Output | void | — |

El evento headerClicked corresponde únicamente a la interacción con el encabezado.

Ejemplo de uso:

```html
<ui-card
  title="Información del personaje"
  elevation="raised">

  <p>Nombre: Rick Sanchez</p>
  <p>Estado: Alive</p>

</ui-card>
```

### Select — ui-select

Selector reutilizable que permite recibir opciones dinámicas y comunicar los cambios al componente padre.

| Nombre | Tipo de API | Tipo de dato | Valor inicial |
|---|---|---|---|
| options | Input | SelectOption[] | [] |
| label | Input | string | '' |
| placeholder | Input | string | 'Selecciona una opción' |
| loading | Input | boolean | false |
| disabled | Input | boolean | false |
| value | Model | string \| null | null |
| selectionChange | Output | SelectOption | — |

Las opciones utilizan la siguiente estructura:

```typescript
interface SelectOption {
  label: string;
  value: string;
}
```

Cada opción debe tener un valor único. El evento selectionChange devuelve el objeto completo de la opción seleccionada.

Ejemplo de uso:

```html
<ui-select
  label="Recurso"
  [options]="recursos"
  [value]="rickMorty.recursoSeleccionado()"
  (selectionChange)="mostrarRecurso($event)">
</ui-select>
```

La propiedad value también admite vinculación bidireccional mediante `[(value)]`.

### Table — ui-table

Tabla genérica que recibe la definición de sus columnas y los registros que debe mostrar.

| Nombre | Tipo de API | Tipo de dato | Valor inicial |
|---|---|---|---|
| columns | Input | TableColumn[] | [] |
| rows | Input | T[] | [] |
| loading | Input | boolean | false |
| emptyMessage | Input | string | 'No hay datos disponibles' |
| errorMessage | Input | string \| null | null |
| actionTriggered | Output | TableAction&lt;T&gt; | — |

Interfaces utilizadas:

```typescript
interface TableColumn {
  key: string;
  header: string;
}

interface TableAction<T> {
  action: 'view' | 'delete';
  row: T;
}
```

La propiedad key debe corresponder a una propiedad del registro que se desea mostrar.

La tabla contempla los siguientes estados:

- Carga: muestra filas skeleton.
- Error: presenta un mensaje cuando falla una petición.
- Vacío: muestra un mensaje cuando no hay registros.
- Datos disponibles: renderiza las filas y sus acciones.

Ejemplo de uso:

```html
<ui-table
  [columns]="columnasActuales()"
  [rows]="filasActuales()"
  [loading]="rickMorty.loading()"
  [errorMessage]="rickMorty.errorMessage()"
  (actionTriggered)="mostrarAccion($event)">
</ui-table>
```

La tabla no ejecuta directamente las acciones de ver o eliminar. El componente padre recibe el evento y decide cómo manejarlo.

Los ejemplos anteriores utilizan propiedades y métodos definidos en el componente consumidor.

## Funcionalidades de la aplicación demo

- Consulta de personajes, episodios y ubicaciones.
- Filtrado de personajes por estado: Alive, Dead y Unknown.
- Reinicio del filtro al cambiar de recurso.
- Columnas dinámicas según el recurso seleccionado.
- Estados de carga, error y ausencia de resultados.
- Modal con información detallada de cada registro.
- Confirmación antes de eliminar.
- Adaptación a dispositivos móviles y escritorio.

La acción de eliminar incluye una confirmación y la emisión del evento correspondiente. No se realiza una eliminación real de los registros.

## Decisiones técnicas

### Separación de responsabilidades

Decidí mantener las peticiones HTTP y el estado de la aplicación dentro de un servicio para evitar que los componentes de la librería dependieran directamente de la API.

### Gestión de estado

Utilicé Signals para manejar el recurso seleccionado, el filtro, los registros y los estados de carga y error.

También utilicé computed() para determinar las columnas y filas que debe mostrar la tabla según el recurso activo.

### Tipado genérico

Implementé Table como un componente genérico para poder utilizar la misma tabla con personajes, episodios y ubicaciones, sin crear componentes independientes para cada recurso.

### Control de peticiones

Cancelé las solicitudes anteriores al iniciar una nueva petición para evitar que una respuesta anterior sobrescribiera los datos del recurso seleccionado.

### Diseño visual

Elegí una interfaz oscura con acentos en verde lima, inspirada en los portales y la ambientación tecnológica de Rick and Morty.

Mantuve una paleta de colores y espaciados consistentes entre los componentes de la librería y la aplicación demo.

### Diseño responsive

Durante las pruebas en dispositivos móviles, identifiqué que los botones Ver y Eliminar quedaban fuera del área visible de la tabla.

Decidí mantener fija la columna de acciones en pantallas pequeñas, permitiendo consultar las demás columnas mediante desplazamiento horizontal.

En los modales, limité la altura de las listas de registros asociados para evitar que el contenido ocupara demasiado espacio.


## Pruebas unitarias

Utilicé Vitest para comprobar el comportamiento del componente Button.

Las pruebas verifican:

- Creación del componente.
- Visualización del texto recibido.
- Emisión del evento clicked.
- Bloqueo de la interacción cuando está deshabilitado.
- Bloqueo de la interacción durante la carga.
- Visualización del indicador de carga.

Para ejecutar las pruebas de la librería:

```bash
ng test ui-lib --watch=false
```

Resultado: 10 pruebas aprobadas en 5 archivos, incluyendo las pruebas básicas generadas por Angular.


## API utilizada

Rick and Morty API

https://rickandmortyapi.com/

## Bitácora de desarrollo

Las dificultades encontradas, las decisiones tomadas y el uso de herramientas de inteligencia artificial se documentan en [DEVELOPMENT_LOG.md](./DEVELOPMENT_LOG.md).