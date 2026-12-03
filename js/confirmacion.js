/**
 * CONFIRMACION.JS - Gestión del formulario de confirmación de asistencia (RSVP)
 * Fiesta de Promoción KINTSUGI 2026
 */
document.addEventListener('DOMContentLoaded', () => {
  const btnAbrirRsvp = document.getElementById('btnAbrirRsvp');
  const modalRsvp = document.getElementById('modalRsvp');
  const btnCerrarRsvp = document.getElementById('btnCerrarRsvp');
  const btnCerrarFeedback = document.getElementById('btnCerrarFeedback');
  const btnVolverAtras = document.getElementById('btnVolverAtras');
  const formRsvp = document.getElementById('formRsvp');
  const rsvpFeedback = document.getElementById('rsvpFeedback');
  const feedbackMsg = document.getElementById('feedbackMsg');
  const radioSi = document.getElementById('asistenciaSi');
  const radioNo = document.getElementById('asistenciaNo');
  const campoAcompanantes = document.getElementById('campoAcompanantes');

  function crearTextoNegrita(texto) {
    const strong = document.createElement('strong');
    strong.textContent = texto;
    return strong;
  }

  function renderFeedbackMsg(nombre, asistencia, acompanantes) {
    if (!feedbackMsg) return;
    feedbackMsg.textContent = '';

    if (asistencia === 'si') {
      feedbackMsg.append('¡Muchas gracias ', crearTextoNegrita(nombre), '! ');
      feedbackMsg.appendChild(document.createElement('br'));
      feedbackMsg.append('Hemos registrado tu asistencia con ', crearTextoNegrita(String(acompanantes)), ' acompañante(s).');
      feedbackMsg.appendChild(document.createElement('br'));
      feedbackMsg.append(
        '¡Te esperamos para compartir esta velada inolvidable junto a ',
        crearTextoNegrita('Jhonmy Quintana .L'),
        ' · Promoción ',
        crearTextoNegrita('KINTSUGI 2026'),
        '!'
      );
    } else {
      feedbackMsg.append('Gracias por avisarnos, ', crearTextoNegrita(nombre), '.');
      feedbackMsg.appendChild(document.createElement('br'));
      feedbackMsg.append('Lamentamos que no puedas acompañarnos en esta gran noche de celebración.');
      feedbackMsg.appendChild(document.createElement('br'));
      feedbackMsg.append('¡Te llevamos en el corazón y tus buenos deseos estarán presentes!');
    }
  }

  // Abrir Modal
  function abrirModal() {
    if (!modalRsvp) return;
    modalRsvp.classList.remove('hidden');
    modalRsvp.classList.add('flex');
    document.body.classList.add('overflow-hidden');
    if (rsvpFeedback) rsvpFeedback.classList.add('hidden');
    if (formRsvp) formRsvp.classList.remove('hidden');
  }

  // Cerrar Modal
  function cerrarModal() {
    if (!modalRsvp) return;
    modalRsvp.classList.add('hidden');
    modalRsvp.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
  }

  if (btnAbrirRsvp) btnAbrirRsvp.addEventListener('click', abrirModal);
  if (btnCerrarRsvp) btnCerrarRsvp.addEventListener('click', cerrarModal);
  if (btnCerrarFeedback) btnCerrarFeedback.addEventListener('click', cerrarModal);
  if (btnVolverAtras) btnVolverAtras.addEventListener('click', cerrarModal);

  // Cerrar con Escape o clic en backdrop
  if (modalRsvp) {
    modalRsvp.addEventListener('click', (e) => {
      if (e.target === modalRsvp) {
        cerrarModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalRsvp && !modalRsvp.classList.contains('hidden')) {
      cerrarModal();
    }
  });

  // Mostrar / Ocultar campo de acompañantes según la opción seleccionada
  if (radioSi && radioNo && campoAcompanantes) {
    radioSi.addEventListener('change', () => {
      campoAcompanantes.classList.remove('hidden');
    });
    radioNo.addEventListener('change', () => {
      campoAcompanantes.classList.add('hidden');
    });
  }

  // Procesamiento del formulario
  if (formRsvp) {
    formRsvp.addEventListener('submit', (e) => {
      e.preventDefault();

      const nombre = document.getElementById('nombreInvitado')?.value.trim();
      const asistencia = document.querySelector('input[name="asistencia"]:checked')?.value;
      const acompanantes = document.getElementById('numAcompanantes')?.value || '0';
      const dedicatoria = document.getElementById('mensajeInvitado')?.value.trim();

      if (!nombre) {
        alert('Por favor, ingresa tu nombre y apellido.');
        return;
      }

      formRsvp.classList.add('hidden');
      if (rsvpFeedback) {
        rsvpFeedback.classList.remove('hidden');
        renderFeedbackMsg(nombre, asistencia, acompanantes);
      }

      // Preparar enlace para WhatsApp
      const btnWhatsapp = document.getElementById('btnEnviarWhatsApp');
      if (btnWhatsapp) {
        const textoMsg = encodeURIComponent(
          `¡Hola! Confirmo mi asistencia para la Fiesta de Promoción de Jhonmy Quintana .L · KINTSUGI 2026:\n- Nombre: ${nombre}\n- Asistencia: ${asistencia === 'si' ? 'Sí asistiré 🎉' : 'No podré asistir'}\n- Acompañantes: ${asistencia === 'si' ? acompanantes : '0'}${dedicatoria ? `\n- Mensaje: ${dedicatoria}` : ''}`
        );
        btnWhatsapp.href = `https://wa.me/51979443870?text=${textoMsg}`;
        btnWhatsapp.classList.remove('hidden');
        window.open(btnWhatsapp.href, '_blank', 'noopener,noreferrer');
      }
    });
  }
});
