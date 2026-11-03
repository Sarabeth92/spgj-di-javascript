import Task from "../models/Task.js";

const tareas = [];

export function agregar(titulo) {
  tareas.push(new Task(titulo));
}

export function completar(titulo) {
  const tarea = tareas.find(tarea => tarea.titulo === titulo);

  if (tarea) {
    tarea.completar();
  }
}

export function pendientes() {
  return tareas.filter(tarea => !tarea.completada);
}

export function listar() {
  return [...tareas];
}