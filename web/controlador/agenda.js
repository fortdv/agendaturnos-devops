import { agenda, seleccionar, disponible } from '../modelo/agenda.js';
import { mostrarAgenda, mostrarSeleccion, mostrarEstado } from '../interfaz.js';

function elegir(nombre, hora) {
  mostrarSeleccion(seleccionar(nombre, hora));
}

mostrarAgenda(agenda, elegir);
elegir('');
disponible().then(mostrarEstado);
