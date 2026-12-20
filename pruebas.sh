set -eu
base="http://localhost:${PUERTO:-8083}"
tmp=$(mktemp -d)
trap 'rm -f "$tmp/modelo" "$tmp/inicio" "$tmp/estado"; rmdir "$tmp"' EXIT
test "$(curl -sS -o "$tmp/inicio" -w '%{http_code}' "$base/")" = 200
curl -fsS "$base/modelo/agenda.js" -o "$tmp/modelo"
curl -fsS "$base/controlador/agenda.js" | grep -Fq 'mostrarAgenda(agenda, elegir)'
curl -fsS "$base/interfaz.js" | grep -Fq 'function mostrarSeleccion'
for texto in 'Medicina general' 'Pediatría' 'Cardiología' '09:00' '12:30' '14:30'; do
  grep -Fq "$texto" "$tmp/modelo"
done
for texto in 'controlador/agenda.js' '<form' 'Enviar solicitud' 'Estado del servicio' 'verificacion.html' 'disabled>Enviar solicitud'; do
  grep -Fq "$texto" "$tmp/inicio"
done
test "$(curl -sS -o "$tmp/estado" -w '%{http_code}' "$base/verificacion.html")" = 200
grep -Fq 'Servicio disponible' "$tmp/estado"
echo "HTTP 200 $base/ y $base/verificacion.html"
