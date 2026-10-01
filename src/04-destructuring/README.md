# 04 · Desestructuración

## Básicos

## Ejercicio 1 · Desestructuración básica de objetos

**Explicación.** Creo el objeto `persona` y utilizo desestructuración para extraer directamente las propiedades `nombre` y `edad` en variables con el mismo nombre.

```js
const persona = {
  nombre: "Sara",
  edad: 34,
  ciudad: "Sotrondio",
};

const { nombre, edad } = persona;

console.log(nombre);
console.log(edad);
```

**Salida**

```text
Sara
34
```

---

## Ejercicio 2 · Renombrar propiedades

**Explicación.** Desestructuro las propiedades `nombre` y `precio` del objeto `producto`, pero las guardo con nombres diferentes utilizando la sintaxis `propiedad: nuevoNombre`.

```js
const producto = {
  nombre: "Teclado",
  precio: 49.99,
};

const { nombre: nombreProducto, precio: precioFinal } = producto;

console.log(nombreProducto);
console.log(precioFinal);
```

**Salida**

```text
Teclado
49.99
```

---

## Ejercicio 3 · Valores por defecto

**Explicación.** Extraigo `tema` e `idioma` del objeto `config`. Como la propiedad `idioma` no existe, la variable recibe `"es"` como valor por defecto. Esto no modifica el objeto original.

```js
const config = {
  tema: "oscuro",
};

const { tema, idioma = "es" } = config;

console.log(tema);
console.log(idioma);
```

**Salida**

```text
oscuro
es
```

---

## Ejercicio 4 · Rest en arrays

**Explicación.** Desestructuro el array `frutas` guardando los dos primeros elementos en `fruta1` y `fruta2`. Con el operador rest `...` guardo todos los elementos restantes en un nuevo array llamado `restoFrutas`.

```js
const frutas = ["manzana", "pera", "plátano", "naranja"];

const [fruta1, fruta2, ...restoFrutas] = frutas;

console.log(fruta1); // manzana
console.log(fruta2); // pera
console.log(restoFrutas); // ["plátano", "naranja"]
```

**Salida**

```text
manzana
pera
["plátano", "naranja"]
```

---

## Ejercicio 5 · Intercambiar variables

**Explicación.** Utilizo desestructuración de arrays para intercambiar los valores de `a` y `b` directamente, sin necesitar una tercera variable auxiliar.

```js
let a = 100;
let b = 200;

[a, b] = [b, a];

console.log(a); // 200
console.log(b); // 100
```

**Salida**

```text
200
100
```

---

## Ejercicio 6 · Desestructuración de arrays anidados

**Explicación.** El array contiene otro array en su segunda posición. Utilizo comas para omitir los elementos que no necesito y extraer directamente `"azul"` en una sola sentencia de desestructuración.

```js
const colores = ["rojo", ["verde", "azul", "amarillo"]];

const [, [, azul]] = colores;

console.log(azul);
```

**Salida**

```text
azul
```

---

## Para pensar

## Ejercicio 7 · Desestructuración en parámetros

**Explicación.** La función `mostrarUsuario` desestructura directamente el objeto recibido en sus parámetros. Para `rol` establezco `"visitante"` como valor por defecto, que se utiliza cuando el objeto no contiene esa propiedad.

```js
function mostrarUsuario({ nombre, rol = "visitante" }) {
  console.log(`${nombre} (${rol})`);
}

mostrarUsuario({ nombre: "Ana", rol: "admin" });
mostrarUsuario({ nombre: "Luis" });
```

**Salida**

```text
Ana (admin)
Luis (visitante)
```

---

## Ejercicio 8 · Desestructuración anidada

**Explicación.** Utilizo una única desestructuración para recorrer la estructura de `respuesta`. Extraigo `status` y `total`, el primer elemento del array `usuarios` en `primerUsuario` y guardo los usuarios restantes en `restoUsuarios` utilizando rest.

```js
const respuesta = {
  status: 200,
  datos: {
    usuarios: ["Ana", "Luis", "Marta"],
    total: 3,
  },
};

const {
  status,
  datos: {
    usuarios: [primerUsuario, ...restoUsuarios],
    total,
  },
} = respuesta;

console.log(status);
console.log(primerUsuario);
console.log(restoUsuarios);
console.log(total);
```

**Salida**

```text
200
Ana
["Luis", "Marta"]
3
```

---

## Ejercicio 9 · Rest en objetos

**Explicación.** Desestructuro `password` para separarlo del resto de propiedades. Con `...usuarioSeguro` guardo las propiedades restantes en un nuevo objeto. El objeto `usuario` original no se modifica.

```js
const usuario = {
  nombre: "Sara",
  email: "sara@email.com",
  password: "1234",
};

const { password, ...usuarioSeguro } = usuario;

console.log(usuarioSeguro);
console.log(usuario);
```

**Salida**

```text
{ nombre: "Sara", email: "sara@email.com" }
{ nombre: "Sara", email: "sara@email.com", password: "1234" }
```

---

## Reto

## Ejercicio 10 · Desestructuración con valores por defecto

**Explicación.** La función `resumirPedido` desestructura directamente el objeto recibido en sus parámetros. Asigno valores por defecto para que la función también pueda trabajar cuando falten algunos datos.

Si no existe `nombre`, se utiliza `"Cliente anónimo"`. Si no hay `lineas`, se utiliza un array vacío. Para `envio` utilizo `= {}` para poder desestructurarlo aunque la propiedad no exista, y `"desconocida"` como valor por defecto para `ciudad`.

```js
function resumirPedido({
  cliente: { nombre = "Cliente anónimo" } = {},
  lineas = [],
  envio: { ciudad = "desconocida" } = {},
}) {
  return `${nombre}: ${lineas.length} líneas, envío a ${ciudad}`;
}

const pedido1 = {
  cliente: { nombre: "Ana" },
  lineas: ["Teclado", "Ratón", "Monitor"],
  envio: { ciudad: "Oviedo" },
};

const pedido2 = {
  cliente: { nombre: "Luis" },
  lineas: ["Cable"],
};

const pedido3 = {
  cliente: {},
  lineas: [],
};

console.log(resumirPedido(pedido1));
console.log(resumirPedido(pedido2));
console.log(resumirPedido(pedido3));
```

**Salida**

```text
Ana: 3 líneas, envío a Oviedo
Luis: 1 líneas, envío a desconocida
Cliente anónimo: 0 líneas, envío a desconocida
```
