# 08 · Fetch API

## Básicos

## Ejercicio 1 · Descargar un usuario con then()

**Explicación.** Utilizo `fetch()` para realizar una petición GET a JSONPlaceholder y obtener los datos del usuario con ID `1`. Con `.then()` convierto la respuesta a JSON y después muestro su nombre y correo electrónico. Utilizo `.catch()` para capturar posibles errores de red.

```js
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then((response) => response.json())
  .then((usuario) => {
    console.log(usuario.name);
    console.log(usuario.email);
  })
  .catch((error) => console.error(error.message));
```

**Salida**

```text
Leanne Graham
Sincere@april.biz
```

---

## Ejercicio 2 · Fetch con async/await y control de errores

**Explicación.** Reescribo el ejercicio anterior utilizando una función `async` y `await` para esperar la respuesta del servidor. Compruebo `response.ok` y, si la petición devuelve un error HTTP, lanzo una excepción con `throw new Error()`.

Utilizo `try/catch` para capturar los errores sin interrumpir la ejecución. Pruebo el usuario `1`, que existe, y el `999`, que devuelve un error `404`.

```js
async function buscarUsuario(id) {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`,
    );

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const usuario = await response.json();
    console.log(usuario.name, usuario.email);
  } catch (error) {
    console.error(error.message);
  }
}

buscarUsuario(1);
buscarUsuario(999);
```

**Salida**

```text
Leanne Graham Sincere@april.biz
Error HTTP: 404
```

---

## Ejercicio 3 · Crear una función reutilizable para obtener JSON

**Explicación.** Creo la función `obtenerJson(url)` para evitar repetir el mismo código en cada petición. La función recibe una URL, realiza el `fetch()`, comprueba si la respuesta es correcta y devuelve los datos convertidos a JSON.

Si el servidor devuelve un error HTTP, lanza una excepción. Reutilizo esta función en los siguientes ejercicios.

```js
async function obtenerJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  return await response.json();
}
```

Esta función no produce una salida por sí sola, ya que se utiliza desde los demás ejercicios.

---

## Ejercicio 4 · Filtrar posts y transformar títulos

**Explicación.** Descargo los posts de JSONPlaceholder utilizando `obtenerJson()`. Después utilizo `filter()` para quedarme únicamente con los que pertenecen al usuario con `userId = 1`.

Con `map()` y `toUpperCase()` creo un array con sus títulos en mayúsculas. Finalmente lo muestro por consola y lo devuelvo.

```js
async function obtenerTitulos() {
  try {
    const posts = await obtenerJson(
      "https://jsonplaceholder.typicode.com/posts",
    );

    const titulos = posts
      .filter((post) => post.userId === 1)
      .map((post) => post.title.toUpperCase());

    console.log(titulos);
    return titulos;
  } catch (error) {
    console.error(error.message);
  }
}

obtenerTitulos();
```

**Salida**

Un array con los 10 títulos del usuario `1` convertidos a mayúsculas.

---

## Ejercicio 5 · Crear un post mediante POST

**Explicación.** Creo un objeto `nuevoPost` con las propiedades `title`, `body` y `userId`. Después realizo una petición `POST` a JSONPlaceholder.

Indico el método HTTP, establezco la cabecera `Content-Type` como `application/json` y utilizo `JSON.stringify()` para convertir el objeto a JSON antes de enviarlo.

Compruebo que la respuesta sea correcta y muestro el ID del post creado. JSONPlaceholder simula la creación y devuelve el ID `101`, aunque no guarda permanentemente el nuevo post.

```js
async function crearPost() {
  const nuevoPost = {
    title: "Mi primer post",
    body: "Aprendiendo Fetch API",
    userId: 1,
  };

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(nuevoPost),
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const datos = await response.json();
    console.log(datos.id);
  } catch (error) {
    console.error(error.message);
  }
}

crearPost();
```

**Salida**

```text
101
```

---

## Para pensar

## Ejercicio 6 · Calcular el precio total de productos electrónicos

**Explicación.** Descargo los productos de Fake Store API utilizando `obtenerJson()`. Después filtro los productos cuya categoría sea `"electronics"`.

Utilizo `reduce()` para sumar sus precios, comenzando con un acumulador de `0`. Finalmente muestro y devuelvo el importe total.

```js
async function calcularElectronica() {
  try {
    const productos = await obtenerJson("https://fakestoreapi.com/products");

    const total = productos
      .filter((producto) => producto.category === "electronics")
      .reduce((suma, producto) => suma + producto.price, 0);

    console.log("Total electrónica:", total);
    return total;
  } catch (error) {
    console.error(error.message);
  }
}

calcularElectronica();
```

**Salida**

```text
Total electrónica: 1994.99
```

El importe corresponde a los datos habituales de prueba de Fake Store API y puede variar si cambian los productos o sus precios.

---

## Ejercicio 7 · Descargar datos en paralelo con Promise.all

**Explicación.** Utilizo `Promise.all()` para descargar los usuarios y los posts al mismo tiempo, en lugar de realizar las peticiones una después de otra.

Después recorro los usuarios con `map()` y utilizo `filter()` para contar cuántos posts pertenecen a cada uno.

Creo un array de objetos con las propiedades `userName` y `postsCount` y lo ordeno de forma descendente mediante `sort()`.

```js
async function contarPosts() {
  try {
    const [usuarios, posts] = await Promise.all([
      obtenerJson("https://jsonplaceholder.typicode.com/users"),
      obtenerJson("https://jsonplaceholder.typicode.com/posts"),
    ]);

    const resultado = usuarios.map((usuario) => {
      return {
        userName: usuario.name,
        postsCount: posts.filter((post) => post.userId === usuario.id).length,
      };
    });

    resultado.sort((a, b) => b.postsCount - a.postsCount);

    console.log(resultado);
    return resultado;
  } catch (error) {
    console.error(error.message);
  }
}

contarPosts();
```

**Salida**

Un array con los 10 usuarios y su número de publicaciones. Con los datos de prueba habituales, cada usuario tiene `10` posts.

```text
[
  { userName: "Leanne Graham", postsCount: 10 },
  { userName: "Ervin Howell", postsCount: 10 },
  { userName: "Clementine Bauch", postsCount: 10 },
  ...
]
```

---

## Ejercicio 8 · Filtrar y ordenar comentarios

**Explicación.** Descargo los comentarios de JSONPlaceholder y utilizo `filter()` para seleccionar aquellos cuyo `body` contiene `"qui"`.

Con `toLowerCase()` hago que la búsqueda no distinga entre mayúsculas y minúsculas. Después utilizo `map()` para convertir los correos electrónicos a minúsculas, conservando el resto de las propiedades mediante el operador spread `...`.

Finalmente ordeno los comentarios por `postId` ascendente y, cuando coinciden, por `email` utilizando `localeCompare()`.

```js
async function filtrarComentarios() {
  try {
    const comentarios = await obtenerJson(
      "https://jsonplaceholder.typicode.com/comments",
    );

    const resultado = comentarios
      .filter((comentario) => comentario.body.toLowerCase().includes("qui"))
      .map((comentario) => {
        return {
          ...comentario,
          email: comentario.email.toLowerCase(),
        };
      })
      .sort((a, b) => {
        return a.postId - b.postId || a.email.localeCompare(b.email);
      });

    console.log(resultado);
    return resultado;
  } catch (error) {
    console.error(error.message);
  }
}

filtrarComentarios();
```

**Salida**

Un array de objetos con los comentarios que contienen `"qui"`, sus correos electrónicos en minúsculas y ordenados por `postId` y `email`.

---

## Ejercicio 9 · Diferenciar errores HTTP y errores de red

**Explicación.** Realizo dos peticiones para comprobar cómo se comporta `fetch()` ante diferentes errores.

La primera petición utiliza una URL válida, pero solicita un post que no existe. El servidor devuelve un error HTTP `404`, aunque la promesa de `fetch()` se resuelve y entra en `.then()`.

La segunda petición utiliza un dominio inexistente. En este caso se produce un error de red, la promesa se rechaza y entra directamente en `.catch()`.

```js
// La primera devuelve un error HTTP 404, pero fetch no rechaza la promesa.
// La segunda falla por un error de red, por eso entra directamente en catch.

fetch("https://jsonplaceholder.typicode.com/posts/999999")
  .then((response) => {
    console.log("Estado HTTP:", response.status);
    console.log("Respuesta correcta:", response.ok);
  })
  .catch((error) => console.error(error.message));

fetch("https://este-dominio-no-existe.invalid/posts")
  .then((response) => console.log(response.status))
  .catch((error) => console.error("Error de red:", error.message));
```

**Salida aproximada**

```text
Estado HTTP: 404
Respuesta correcta: false
Error de red: Failed to fetch
```

El mensaje concreto del error de red puede variar según el navegador.

---

## Reto

## Ejercicio 10 · Mostrar usuarios en una página HTML

**Explicación.** En lugar de mostrar los resultados únicamente en la consola, utilizo JavaScript para insertar los usuarios directamente en la página.

Primero añado un botón con el ID `recargar` y una lista con el ID `usuarios` en `index.html`.

```html
<h1>Fetch API</h1>

<button id="recargar">Recargar</button>
<ul id="usuarios"></ul>

<script src="./exercises.js"></script>
```

### Descargar y renderizar los usuarios

**Explicación.** Creo la función `renderizarUsuarios()` para descargar los usuarios de JSONPlaceholder y mostrarlos en la lista HTML.

Obtengo el elemento mediante `getElementById()` y muestro inicialmente `"Cargando..."`.

Cuando termina la petición, limpio la lista con `innerHTML = ""` y recorro los usuarios utilizando `forEach()`. Para cada uno creo un elemento `<li>` con `createElement()`, añado su nombre y correo electrónico mediante `textContent` y lo inserto en la lista con `appendChild()`.

Si ocurre un error, muestro su mensaje en la propia lista.

```js
async function renderizarUsuarios() {
  const lista = document.getElementById("usuarios");

  lista.textContent = "Cargando...";

  try {
    const usuarios = await obtenerJson(
      "https://jsonplaceholder.typicode.com/users",
    );

    lista.innerHTML = "";

    usuarios.forEach((usuario) => {
      const li = document.createElement("li");
      li.textContent = `${usuario.name} - ${usuario.email}`;
      lista.appendChild(li);
    });
  } catch (error) {
    lista.textContent = `Error: ${error.message}`;
  }
}
```

### Conectar el botón y cargar los usuarios

**Explicación.** Utilizo `addEventListener()` para ejecutar `renderizarUsuarios()` cada vez que se pulsa el botón `"Recargar"`.

También llamo a la función directamente para que los usuarios aparezcan al abrir la página, sin necesidad de pulsar el botón por primera vez.

```js
document
  .getElementById("recargar")
  .addEventListener("click", renderizarUsuarios);

renderizarUsuarios();
```

**Salida en la página**

```text
Fetch API

[Recargar]

Leanne Graham - Sincere@april.biz
Ervin Howell - Shanna@melissa.tv
Clementine Bauch - Nathan@yesenia.net
Patricia Lebsack - Julianne.OConner@kory.org
Chelsey Dietrich - Lucio_Hettinger@annie.ca
Mrs. Dennis Schulist - Karley_Dach@jasper.info
Kurtis Weissnat - Telly.Hoeger@billy.biz
Nicholas Runolfsdottir V - Sherwood@rosamond.me
Glenna Reichert - Chaim_McDermott@dana.io
Clementina DuBuque - Rey.Padberg@karina.biz
```

Al pulsar **Recargar**, se vuelve a realizar la petición y se actualiza la lista.

Si la petición falla, aparece el mensaje de error en lugar de dejar la lista vacía.

---

**Nota sobre la ejecución.** Los ejercicios se ejecutan utilizando Live Server en VS Code. Como las peticiones `fetch()` son asíncronas, los resultados pueden aparecer en la consola en un orden diferente al de los ejercicios. Las salidas anteriores están documentadas individualmente.
