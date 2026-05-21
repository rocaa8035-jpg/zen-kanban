# Zen Kanban - Tablero de Productividad Reactivo con Angular Signals

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.12.

# Badge / Enlace de la Demo

[Ver Demo en Vivo 🚀](https://zen-kanban-chi.vercel.app/).

# Puntos Clave del Backend/Arquitectura

Angular Signals: Gestión del estado inmutable y reactividad sin sobrecarga de memoria.

Angular CDK Drag and Drop: Experiencia nativa, interactiva y fluida al arrastrar elementos entre columnas.

Modularización: Separación limpia de responsabilidades usando Componentes Independientes (Stand-alone) y un Servicio de Estado centralizado (KanbanService).

Persistencia Local: Sincronización automática de datos en LocalStorage mediante effect().

Animaciones Fluídas: Transiciones de reordenamiento aceleradas por GPU y animaciones de entrada (@angular/animations) inspiradas en la filosofía zen.

# Instrucciones de Instalación

git clone <url-del-repo>
npm install
ng serve

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
