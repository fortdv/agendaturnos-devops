export const agenda = [
  { nombre: 'Medicina general', dia: 'Lunes', horas: ['09:00', '11:30', '15:00'] },
  { nombre: 'Pediatría', dia: 'Martes', horas: ['10:00', '12:30', '16:00'] },
  { nombre: 'Cardiología', dia: 'Miércoles', horas: ['08:30', '11:00', '14:30'] }
];

export function seleccionar(nombre, hora = '') {
  const especialidad = agenda.find(item => item.nombre === nombre);
  return { especialidad, hora: especialidad?.horas.includes(hora) ? hora : '' };
}

export async function disponible() {
  try {
    const respuesta = await fetch('verificacion.html', { cache: 'no-store' });
    return respuesta.ok && (await respuesta.text()).includes('Servicio disponible');
  } catch {
    return false;
  }
}
