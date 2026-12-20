const lista = document.querySelector('#horarios');
const selector = document.querySelector('#especialidad');
const horario = document.querySelector('#hora');

export function mostrarAgenda(agenda, elegir) {
  for (const { nombre, dia, horas } of agenda) {
    selector.add(new Option(nombre));
    const fila = document.createElement('article');
    const titulo = document.createElement('h3');
    const fecha = document.createElement('span');
    const botones = document.createElement('div');
    titulo.textContent = nombre;
    fecha.textContent = dia;
    for (const hora of horas) {
      const boton = document.createElement('button');
      boton.textContent = hora;
      boton.dataset.nombre = nombre;
      boton.onclick = () => {
        elegir(nombre, hora);
        if (window.innerWidth < 900) horario.focus();
      };
      botones.append(boton);
    }
    fila.append(titulo, fecha, botones);
    lista.append(fila);
  }
  selector.onchange = () => elegir(selector.value);
  horario.onchange = () => elegir(selector.value, horario.value);
}

export function mostrarSeleccion({ especialidad, hora }) {
  selector.value = especialidad?.nombre ?? '';
  horario.disabled = !especialidad;
  horario.replaceChildren(new Option('Selecciona un horario', ''));
  if (especialidad) {
    for (const valor of especialidad.horas) {
      horario.add(new Option(especialidad.dia + ' · ' + valor, valor));
    }
  }
  horario.value = hora;
  for (const boton of lista.querySelectorAll('button')) {
    const activo = boton.dataset.nombre === selector.value && boton.textContent === hora;
    boton.setAttribute('aria-pressed', activo);
  }
}

export function mostrarEstado(ok) {
  document.querySelector('#estado').textContent = ok ? 'Servicio disponible' : 'Servicio sin verificar';
}
