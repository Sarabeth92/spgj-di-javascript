# 06 · Módulos

## Básicos

## Ejercicio 1 · Exportar e importar constantes

**Explicación.** Creo el archivo `constants.js` con las constantes `APP_NAME`, `VERSION` y `AUTOR` exportadas con nombre. Después las importo en `exercises.js` y muestro sus valores por consola.

```js
import { APP_NAME, VERSION, AUTOR } from "./constants.js";

console.log(APP_NAME);
console.log(VERSION);
console.log(AUTOR);
```

---

## Ejercicio 2 · Exportar e importar funciones

**Explicación.** En `operations.js` creo y exporto las funciones `sumar`, `restar`, `multiplicar` y `dividir`. Las importo mediante sus nombres y pruebo cada una con diferentes valores.

```js
import { sumar, restar, multiplicar, dividir } from "./operations.js";

console.log(sumar(5, 3));
console.log(restar(10, 4));
console.log(multiplicar(3, 4));
console.log(dividir(10, 2));
```

**Salida**

```text
8
6
12
5
```

---

## Ejercicio 3 · Exportación por defecto

**Explicación.** En `greetings.js` la función `saludar` está exportada por defecto. Al ser una exportación `default`, puedo importarla utilizando un nombre diferente, en este caso `saludo`.

```js
import saludo from "./greetings.js";

console.log(saludo("Sara"));
```

**Salida**

```text
Hola, Sara
```

---

## Ejercicio 4 · Combinar exportación default y named

**Explicación.** En `utils.js` se exportan con nombre `SEPARADOR` y `mayusculas`, mientras que la función `primero` se exporta por defecto. Puedo importar ambos tipos de exportaciones en una misma línea.

```js
import primero, { SEPARADOR, mayusculas } from "./utils.js";

console.log(SEPARADOR);
console.log(mayusculas("hola"));
console.log(primero(["Ana", "Luis", "Marta"]));
```

**Salida**

```text
----------------
HOLA
Ana
```

---

## Para pensar

## Ejercicio 5 · Importar utilizando alias

**Explicación.** Las funciones `areaCirculo` y `areaCuadrado` se exportan desde `math.js`. Al importarlas utilizo `as` para cambiar sus nombres a `circulo` y `cuadrado`. Para el círculo utilizo `toFixed(2)` para mostrar el resultado con dos decimales.

```js
import { areaCirculo as circulo, areaCuadrado as cuadrado } from "./math.js";

console.log(circulo(5).toFixed(2));
console.log(cuadrado(4));
```

**Salida**

```text
78.54
16
```

---

## Ejercicio 6 · Importar como namespace

**Explicación.** Importo todas las exportaciones de `people.js` dentro del objeto `personas` utilizando `import * as`. Después utilizo `Object.values()` para obtener sus valores y los recorro con `forEach()`.

```js
import * as personas from "./people.js";

Object.values(personas).forEach((persona) => {
  console.log(persona);
});
```

---

## Ejercicio 7 · Errores de importación

**Explicación.** Provoco intencionadamente dos errores para comprobar el funcionamiento de los módulos. Primero elimino `type="module"` del `script` de `index.html`. Después intento importar `sumar` como si fuera una exportación por defecto cuando realmente es una exportación con nombre.

Al quitar `type="module"` se obtiene:

```text
Uncaught SyntaxError: Cannot use import statement outside a module
index.html:1 Unsafe attempt to load URL file:///C:/Users/sarab/Desktop/DI/di-javascript/src/06-modules/index.html from frame with URL file:///C:/Users/sarab/Desktop/DI/di-javascript/src/06-modules/index.html. 'file:' URLs are treated as unique security origins.
```

Para provocar el segundo error se utiliza:

```js
import sumar from "./operations.js";
```

Y se obtiene:

```text
SyntaxError: The requested module './operations.js' does not provide an export named 'default'
```

Después de comprobar ambos errores vuelvo a dejar correctamente el import:

```js
import { sumar, restar, multiplicar, dividir } from "./operations.js";
```

---

## Ejercicio 8 · Re-exportar desde `index.js`

**Explicación.** Las funciones de validación se encuentran dentro de la carpeta `validators`. El archivo `index.js` las re-exporta, permitiendo importar ambas funciones desde un único archivo.

```js
import { validarEmail, validarTelefono } from "./validators/index.js";

console.log(validarEmail("ana@correo.com"));
console.log(validarTelefono("666123456"));
```

**Salida**

```text
true
true
```

---

## Reto

## Ejercicio 9 · Mini aplicación de tareas

**Explicación.** La aplicación utiliza un modelo `Task` y un servicio de tareas. Desde `exercises.js` importo las funciones `agregar`, `completar`, `pendientes` y `listar`.

Añado tres tareas y marco `"Hacer ejercicios"` como completada. Después obtengo las tareas pendientes y las recorro para mostrar sus títulos.

```js
import { agregar, completar, pendientes, listar } from "./services/tasks.js";

agregar("Estudiar módulos");
agregar("Hacer ejercicios");
agregar("Hacer commit");

completar("Hacer ejercicios");

const tareasPendientes = pendientes();

console.log(`Pendientes: ${tareasPendientes.length}`);

tareasPendientes.forEach((tarea) => {
  console.log(`- ${tarea.titulo}`);
});
```

**Salida**

```text
Pendientes: 2
- Estudiar módulos
- Hacer commit
```

### Comprobar que `listar()` devuelve una copia

**Explicación.** Guardo el resultado de `listar()` en la variable `copia` y añado una tarea nueva a ese array. Después vuelvo a consultar `pendientes()`.

Como el número de tareas pendientes continúa siendo `2`, compruebo que he modificado solamente la copia y no el array privado que mantiene el servicio.

```js
const copia = listar();

copia.push({
  titulo: "Tarea falsa",
  completada: false,
});

console.log(`Pendientes después de modificar la copia: ${pendientes().length}`);
```

**Salida**

```text
Pendientes después de modificar la copia: 2
```
