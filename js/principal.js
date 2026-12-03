/**
 * PRINCIPAL.JS - Orquestador de la invitación, animación del sobre y luces brillantes
 */
document.addEventListener('DOMContentLoaded', () => {
  const envelopeScreen = document.getElementById('envelopeScreen');
  const envelopeWrapper = document.getElementById('envelopeWrapper');
  const btnAbrirSobre = document.getElementById('btnAbrirSobre');
  const waxSeal = document.getElementById('waxSeal');
  const invitationContent = document.getElementById('invitationContent');
  const btnVolverInicio = document.querySelectorAll('.btn-volver-inicio, [href="#inicio"]');

  let sobreAbierto = false;
  let invitacionRevelada = false;
  let revealTimer = null;

  function mostrarInvitacion() {
    if (invitacionRevelada) return;
    invitacionRevelada = true;

    if (revealTimer) {
      clearTimeout(revealTimer);
      revealTimer = null;
    }

    if (envelopeScreen) {
      envelopeScreen.classList.add('revealed');
      setTimeout(() => {
        envelopeScreen.style.display = 'none';
      }, 850);
    }

    if (invitationContent) {
      invitationContent.classList.remove('pointer-events-none');
      invitationContent.style.opacity = '1';
    }

    iniciarObservadorScroll();
    crearDestellosFondo();
    crearLucesBanda('sparklesBand1', 26);
    crearLucesBanda('sparklesBand2', 20);
  }

  function abrirInvitacion() {
    if (sobreAbierto) return;
    sobreAbierto = true;

    if (envelopeWrapper) {
      envelopeWrapper.classList.add('open');
    }

    if (window.reproductorGraduacion) {
      window.reproductorGraduacion.play();
    }

    revealTimer = setTimeout(mostrarInvitacion, 5200);
  }

  if (waxSeal) {
    waxSeal.addEventListener('click', (e) => {
      e.stopPropagation();
      abrirInvitacion();
    });
  }

  if (btnAbrirSobre) {
    btnAbrirSobre.addEventListener('click', (e) => {
      e.stopPropagation();
      abrirInvitacion();
    });
  }

  if (envelopeWrapper) {
    envelopeWrapper.addEventListener('click', () => {
      if (!sobreAbierto) {
        abrirInvitacion();
      } else {
        mostrarInvitacion();
      }
    });
  }

  btnVolverInicio.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  });

  function iniciarObservadorScroll() {
    const observerOptions = {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -30px 0px'
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach((el) => {
      observer.observe(el);
    });
  }

  // Lluvia elegante de brillitos brillantes y destellos/láminas rosa cayendo en el fondo
  function crearLluviaBrillosYRosas(contenedor, cantidad, conParticulasSuaves) {
    if (!contenedor || contenedor.childElementCount > 0) return;

    const coloresBrillo = ['#FFFFFF', '#FFF9F2', '#E8D5B5', '#E8C5C9'];
    const coloresRosa = ['#D9A6AE', '#E8C5C9', '#E6A7B3', '#C99A83'];

    for (let i = 0; i < cantidad; i++) {
      const elem = document.createElement('div');
      const tipo = i % 5;
      const sway = `${(Math.random() * 44 - 22).toFixed(1)}px`;
      const dur = Math.random() * 6 + 7.5;
      const delay = -(Math.random() * dur).toFixed(2);

      elem.style.left = `${(Math.random() * 96 + 2).toFixed(2)}%`;
      elem.style.setProperty('--sway', sway);
      elem.style.setProperty('--fall-dur', `${dur.toFixed(2)}s`);
      elem.style.animationDelay = `${delay}s`;

      if (tipo === 0 || tipo === 1) {
        // Brillito estrella brillante
        const size = Math.random() * 6 + 7;
        const color = coloresBrillo[i % coloresBrillo.length];
        elem.className = 'falling-glitter-star';
        elem.style.width = `${size.toFixed(1)}px`;
        elem.style.height = `${size.toFixed(1)}px`;
        elem.style.background = `radial-gradient(circle, #FFFFFF 0%, #FFF9F2 38%, ${color} 78%, #C99A83 100%)`;
        elem.style.filter = `drop-shadow(0 0 4px rgba(255, 255, 255, 0.95)) drop-shadow(0 0 7px rgba(201, 154, 131, 0.72))`;
        elem.style.setProperty('--peak-opacity', '0.96');
      } else if (tipo === 2) {
        // Micro-destello luminoso cayendo
        const size = Math.random() * 3 + 3;
        const color = i % 2 === 0 ? '#FFF9F2' : '#D9A6AE';
        elem.className = 'falling-glitter-dot';
        elem.style.width = `${size.toFixed(1)}px`;
        elem.style.height = `${size.toFixed(1)}px`;
        elem.style.backgroundColor = color;
        elem.style.boxShadow = `0 0 ${Math.round(size * 2.2)}px #FFFFFF, 0 0 ${Math.round(size * 3.8)}px rgba(217, 166, 174, 0.85)`;
        elem.style.setProperty('--peak-opacity', '0.92');
      } else {
        // Pétalo rosa cayendo suavemente
        const width = Math.random() * 8 + 10;
        const height = width * (1.25 + Math.random() * 0.35);
        const rosaBase = coloresRosa[i % coloresRosa.length];
        elem.className = 'falling-rose-petal';
        elem.style.width = `${width.toFixed(1)}px`;
        elem.style.height = `${height.toFixed(1)}px`;
        elem.style.background = `linear-gradient(145deg, rgba(255, 249, 242, 0.9) 0%, ${rosaBase} 42%, rgba(176, 126, 105, 0.72) 100%)`;
        elem.style.boxShadow = `0 1px 5px rgba(109, 78, 76, 0.2), 0 0 8px rgba(217, 166, 174, 0.5), inset 1px 0 2px rgba(255, 255, 255, 0.65)`;
        elem.style.setProperty('--peak-opacity', '0.88');
      }

      contenedor.appendChild(elem);
    }

    if (conParticulasSuaves) {
      for (let j = 0; j < 10; j++) {
        const particula = document.createElement('div');
        const size = Math.random() * 3 + 2;
        const color = j % 2 === 0 ? '#E8C5C9' : '#E8D5B5';
        particula.className = 'luminous-particle';
        particula.style.width = `${size.toFixed(1)}px`;
        particula.style.height = `${size.toFixed(1)}px`;
        particula.style.left = `${(Math.random() * 94 + 3).toFixed(2)}%`;
        particula.style.top = `${(Math.random() * 90 + 5).toFixed(2)}%`;
        particula.style.animationDelay = `${(Math.random() * 4).toFixed(2)}s`;
        particula.style.backgroundColor = color;
        particula.style.boxShadow = `0 0 ${(size * 2.5).toFixed(1)}px ${color}`;
        contenedor.appendChild(particula);
      }
    }
  }

  // Pétalos y brillitos en la portada clara
  function crearParticulasPortada() {
    const contenedor = document.getElementById('coverParticlesContainer');
    crearLluviaBrillosYRosas(contenedor, 24, true);
  }

  // Lluvia continua de pétalos y brillitos en el fondo general
  function crearDestellosFondo() {
    const contenedor = document.getElementById('sparklesContainer');
    crearLluviaBrillosYRosas(contenedor, 44, false);
  }

  // Luces brillantes y estrellas detrás de las tarjetas transparentes en bandas oscuras
  function crearLucesBanda(idContenedor, cantidad) {
    const contenedor = document.getElementById(idContenedor);
    if (!contenedor || contenedor.childElementCount > 0) return;

    const colores = ['#FFFFFF', '#FFF9F2', '#E8D5B5', '#E8C5C9'];

    for (let i = 0; i < cantidad; i++) {
      const elem = document.createElement('div');
      const tipo = i % 4;
      const color = colores[i % colores.length];
      const dx = (Math.random() * 36 - 18).toFixed(1) + 'px';
      const dy = (Math.random() * 38 - 19).toFixed(1) + 'px';

      elem.style.left = `${Math.random() * 94 + 3}%`;
      elem.style.top = `${Math.random() * 92 + 4}%`;
      elem.style.animationDelay = `${(Math.random() * 4).toFixed(2)}s`;
      elem.style.setProperty('--dx', dx);
      elem.style.setProperty('--dy', dy);

      if (tipo === 0 || tipo === 1) {
        const size = Math.random() * 10 + 7;
        elem.className = 'star-sparkle';
        elem.style.width = `${size}px`;
        elem.style.height = `${size}px`;
        elem.style.background = `radial-gradient(circle, #FFFFFF 15%, ${color} 75%)`;
        elem.style.filter = `drop-shadow(0 0 ${Math.round(size * 0.8)}px ${color})`;
        elem.style.setProperty('--dur', `${(Math.random() * 2.5 + 3.2).toFixed(2)}s`);
      } else if (tipo === 2) {
        const size = Math.random() * 9 + 6;
        elem.className = 'moving-light-orb';
        elem.style.width = `${size}px`;
        elem.style.height = `${size}px`;
        elem.style.backgroundColor = color;
        elem.style.boxShadow = `0 0 ${size * 3.2}px ${color}, 0 0 ${size * 1.5}px rgba(232, 213, 181, 0.9)`;
        elem.style.setProperty('--dur', `${(Math.random() * 3 + 5.5).toFixed(2)}s`);
      } else {
        const size = Math.random() * 4 + 2.5;
        elem.className = 'sparkle';
        elem.style.width = `${size}px`;
        elem.style.height = `${size}px`;
        elem.style.backgroundColor = color;
        elem.style.boxShadow = `0 0 ${size * 2.8}px ${color}, 0 0 ${size * 4}px rgba(232, 197, 201, 0.75)`;
        elem.style.setProperty('--dur', `${(Math.random() * 2.5 + 3.5).toFixed(2)}s`);
      }

      contenedor.appendChild(elem);
    }
  }

  crearParticulasPortada();
});
