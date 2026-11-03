export default class Task {
  constructor(titulo, completada = false) {
    this.titulo = titulo;
    this.completada = completada;
  }

  completar() {
    this.completada = true;
  }
}