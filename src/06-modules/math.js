export const PI = 3.1416;
export const E = 2.7182;

export function suma(a, b) {
  return a + b;
}

export function resta(a, b) {
  return a - b;
}

export class Calculadora {
  static multiplicar(a, b) {
    return a * b;
  }
}

export function areaCirculo(radio) {
  return Math.PI * radio ** 2;
}

export function areaCuadrado(lado) {
  return lado ** 2;
}
