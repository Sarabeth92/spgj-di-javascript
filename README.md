# JavaScript

**Autora:** Sara Pérez García-Jove  
**Curso:** 2.º de Desarrollo de Aplicaciones Multiplataforma (DAM)  
**Asignatura:** Desarrollo de Interfaces

## Descripción

Repositorio de prácticas y ejercicios de JavaScript.

El proyecto está organizado por temas e incluye ejemplos prácticos, ejercicios resueltos y documentación para facilitar el aprendizaje y la consulta de los diferentes conceptos de JavaScript.

## Contenidos

| Tema | Contenido                                    |
| ---- | -------------------------------------------- |
| 01   | [Variables](./src/01-variables/)             |
| 02   | [Tipos de datos](./src/02-types/)            |
| 03   | [Funciones](./src/03-functions/)             |
| 04   | [Desestructuración](./src/04-destructuring/) |
| 05   | [Métodos de arrays](./src/05-array-methods/) |
| 06   | [Módulos](./src/06-modules/)                 |
| 07   | [Promesas y async/await](./src/07-promises/) |
| 08   | [Fetch API](./src/08-fetch/)                 |

## Estructura del proyecto

Cada tema se encuentra organizado en una carpeta independiente dentro de `src/`.

Los archivos principales son:

- **`examples.js`**: ejemplos prácticos de los conceptos explicados en la teoría.
- **`exercises.js`**: ejercicios resueltos para practicar los contenidos.
- **`README.md`**: documentación de los ejercicios, con explicaciones, código y resultados.
- **`index.html`**: página HTML utilizada para ejecutar los archivos JavaScript en el navegador.

El repositorio también incluye una carpeta `assets/` con recursos compartidos, como los estilos CSS.

## Ejecución

Para ejecutar los ejemplos y ejercicios:

1. Clonar o descargar el repositorio.
2. Abrir el proyecto en **Visual Studio Code**.
3. Acceder a la carpeta del tema correspondiente.
4. Abrir su archivo `index.html` utilizando la extensión **Live Server**.
5. Pulsar `F12` en el navegador y acceder a la pestaña **Console** para visualizar los resultados.

Para alternar entre ejemplos y ejercicios, modificar la referencia al archivo JavaScript dentro de `index.html`:

**Ejemplos:**

```html
<script type="module" src="./examples.js"></script>
```

**Ejercicios:**

```html
<script type="module" src="./exercises.js"></script>
```

En el tema de Fetch API, algunos ejercicios también muestran los resultados directamente en la página HTML.

## Tecnologías utilizadas

- JavaScript (ES6+)
- HTML5
- CSS3
- Visual Studio Code
- Live Server
- Git y GitHub

## Objetivo

Practicar y consolidar los fundamentos de JavaScript, desde las variables y los tipos de datos hasta el trabajo con módulos, promesas, programación asíncrona y peticiones HTTP mediante Fetch API.
