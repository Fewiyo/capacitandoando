// Completar cuando esté definido. Mientras estén vacíos, la página dice que el contacto viene pronto.
const CONTACTO = {
  correo: 'contacto@capacitandoando.cl',
  whatsapp: '' // solo números, con 56 adelante
};
const caja = document.getElementById('datos-contacto');
if (caja && (CONTACTO.correo || CONTACTO.whatsapp)) {
  caja.textContent = '';
  const boton = (texto, url, clase) => {
    const a = document.createElement('a');
    a.className = clase; a.href = url; a.textContent = texto;
    caja.append(a);
  };
  caja.className = 'botones';
  if (CONTACTO.correo) boton('Escribir a ' + CONTACTO.correo, 'mailto:' + CONTACTO.correo + '?subject=' + encodeURIComponent('Reunión de 20 minutos'), 'boton');
  if (CONTACTO.whatsapp) boton('Escribir por WhatsApp', 'https://wa.me/' + CONTACTO.whatsapp, CONTACTO.correo ? 'boton borde' : 'boton');
}
