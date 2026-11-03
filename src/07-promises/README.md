# 07 · Promesas y async/await

## Básicos

## Ejercicio 1 · Crear y consumir una promesa

**Explicación.** Creo una promesa utilizando `new Promise()` que se resuelve con el mensaje `"Hola"` después de un segundo. Utilizo `setTimeout()` para establecer el retraso y `.then()` para mostrar el resultado cuando la promesa se cumple.

```js
const promesaHola = new Promise((resolve) => {
  setTimeout(() => resolve("Hola"), 1000);
});

promesaHola.then((mensaje) => console.log(mensaje));
```

**Salida**

```text
Hola
```

---

## Ejercicio 2 · Crear una función de espera

**Explicación.** Creo la función `esperar(ms)`, que devuelve una promesa que se resuelve después del tiempo indicado en milisegundos. Utilizo `.then()` para imprimir un mensaje después de esperar 500 milisegundos.

```js
function esperar(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

esperar(500).then(() => console.log("medio segundo"));
```

**Salida**

```text
medio segundo
```

---

## Ejercicio 3 · Rechazar una promesa

**Explicación.** Creo una promesa rechazada con `Promise.reject()` y un error con el mensaje `"Fallo"`. Utilizo `.catch()` para capturar el error y `.finally()` para ejecutar un mensaje al terminar, independientemente del resultado.

```js
const promesaError = Promise.reject(new Error("Fallo"));

promesaError
  .catch((error) => console.log(error.message))
  .finally(() => console.log("Terminado"));
```

**Salida**

```text
Fallo
Terminado
```

---

## Ejercicio 4 · Consumir una promesa con async/await

**Explicación.** Creo la función `obtenerDatos()`, que devuelve una promesa después de 500 milisegundos. Si `forzarError` es `true`, la promesa se rechaza; en caso contrario, devuelve un array de tecnologías.

Después creo una función `async` para utilizar `await` y capturar los posibles errores mediante `try/catch`. Pruebo ambos casos.

```js
function obtenerDatos(forzarError = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const datos = ["JS", "TS", "React"];

      if (forzarError || datos.length === 0) {
        reject(new Error("No se encontraron datos"));
        return;
      }

      resolve(datos);
    }, 500);
  });
}

async function probarDatos(forzarError) {
  try {
    const datos = await obtenerDatos(forzarError);
    console.log(datos);
  } catch (error) {
    console.log(error.message);
  }
}

probarDatos(false);
probarDatos(true);
```

**Salida**

```text
["JS", "TS", "React"]
No se encontraron datos
```

---

## Ejercicio 5 · Dividir utilizando promesas

**Explicación.** Creo la función `dividir(a, b)`, que devuelve una promesa. Si el divisor es distinto de cero, la promesa se resuelve con el resultado de la división. Si es cero, se rechaza con un error.

Pruebo una división correcta y otra que provoca un error.

```js
function dividir(a, b) {
  return new Promise((resolve, reject) => {
    if (b === 0) {
      reject(new Error("No se puede dividir entre cero"));
    } else {
      resolve(a / b);
    }
  });
}

dividir(10, 2)
  .then((resultado) => console.log(resultado))
  .catch((error) => console.log(error.message));

dividir(10, 0)
  .then((resultado) => console.log(resultado))
  .catch((error) => console.log(error.message));
```

**Salida**

```text
5
No se puede dividir entre cero
```

---

## Para pensar

## Ejercicio 6 · Orden de ejecución asíncrona

**Explicación.** Antes de ejecutar el código, predigo que el orden será `1, 4, 3, 2`.

Los `console.log()` normales se ejecutan primero porque son síncronos. Después se ejecuta la promesa, que utiliza la cola de microtareas, y finalmente el `setTimeout()`, que utiliza la cola de tareas.

Por eso `"3"` aparece antes que `"2"`, aunque ambas operaciones se hayan programado para ejecutarse más tarde.

```js
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
```

**Salida**

```text
1
4
3
2
```

---

## Ejercicio 7 · Corregir un encadenamiento de promesas

**Explicación.** El código original imprime `undefined` porque dentro del primer `.then()` se llama a `obtenerUsuario(id)` sin devolver su resultado.

Para corregirlo añado `return`, de manera que el siguiente `.then()` reciba el usuario obtenido.

```js
function obtenerId() {
  return Promise.resolve(7);
}

function obtenerUsuario(id) {
  return Promise.resolve({ id, nombre: "Ana" });
}

// El error original es que falta return dentro de then.
// Sin return, el siguiente then recibe undefined.

obtenerId()
  .then((id) => {
    return obtenerUsuario(id);
  })
  .then((usuario) => console.log(usuario));
```

**Salida**

```text
{ id: 7, nombre: "Ana" }
```

---

## Ejercicio 8 · Comparar ejecución secuencial y paralela

**Explicación.** Utilizo la función `esperar()` del ejercicio 2 para realizar tres esperas de 300, 500 y 800 milisegundos.

Primero utilizo `await` de forma secuencial, esperando a que termine cada operación antes de comenzar la siguiente. Después utilizo `Promise.all()` para ejecutar las tres esperas en paralelo.

Con `Date.now()` calculo el tiempo total de cada ejecución.

```js
async function compararEsperas() {
  let inicio = Date.now();

  await esperar(300);
  await esperar(500);
  await esperar(800);

  console.log("Secuencial:", Date.now() - inicio, "ms");

  inicio = Date.now();

  await Promise.all([esperar(300), esperar(500), esperar(800)]);

  console.log("Paralelo:", Date.now() - inicio, "ms");
}

compararEsperas();

// Tiempos aproximados:
// Secuencial: 1600 ms
// Paralelo: 800 ms
// En paralelo las tres esperas comienzan a la vez.
```

\*\*Salida
