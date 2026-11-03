export default class Persona {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }

  presentarse() {
    return `Soy ${this.nombre}, tengo ${this.edad} años`;
  }
}

export const persona1 = "Ana";
export const persona2 = "Luis";
export const persona3 = "Marta";
export const persona4 = "Pedro";