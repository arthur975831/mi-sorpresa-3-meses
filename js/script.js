/* ==========================================================================
   CONFIGURACIÓN PERSONALIZABLE DE NUESTRA HISTORIA
   Edita únicamente este bloque con tus datos reales antes de subir a GitHub.
   ========================================================================== */
const CONFIG = {
  // 1. Nombres o apodos
  nombreNovia: 'Mi Princesa',        // Ejemplo: 'Sofi', 'Princesa', 'Camila'
  miNombre: 'Tu Arthur',          // Ejemplo: 'Arturo'

  // 2. FECHA Y HORA EXACTAS DE INICIO DE NOVIAZGO
  // Formato ISO: 'AAAA-MM-DDTHH:MM:SS' (Hora local en formato 24 horas)
  fechaInicio: '2026-10-03T10:00:00',

  // 3. Texto de la carta interactiva (usa \n\n para separar párrafos)
  fechaCarta: '3 meses juntos',
  mensajeCarta:
    'Han pasado tres meses desde que empezamos esta historia y todavía me sorprende lo natural que se siente todo cuando estoy contigo.\n\n' +
    'Gracias por las charlas que se alargan sin darnos cuenta, por tu forma de escuchar, por tu risa y por hacer que incluso los días normales se sientan especiales. Valoro muchísimo tu compañía y la calma bonita que traes a mi vida.\n\n' +
    'Estos noventa días son apenas nuestras primeras páginas, y me ilusiona todo lo que nos falta por descubrir, reír y construir juntos.',
  firmaCarta: 'Siempre tuyo ❤️',

  // 4. Galería de recuerdos (rutas exactas de tus archivos en assets/fotos/)
  recuerdos: [
    {
      imagen: 'assets/fotos/recuerdo-1.jpeg',
      etiqueta: 'El comienzo',
      descripcion: 'El día en que todo empezó y supe que quería compartir mis días contigo.'
    },
    {
      imagen: 'assets/fotos/hamburguesa.jpeg',
      etiqueta: 'La hamburguesa que cruzó nuestros caminos',
      descripcion: 'Uno de esos momentos simples que se quedan guardados para siempre.'
    },
    {
      imagen: 'assets/fotos/recuerdo-2.jpeg',
      etiqueta: 'Cómplices',
      descripcion: 'Contigo cualquier plan improvisado se convierte en mi lugar favorito.'
    },
    {
      imagen: 'assets/fotos/recuerdo-3.jpeg',
      etiqueta: 'Recuerdos bonitos',
      descripcion: 'Momentos que guardo con mucho cariño de estos primeros meses.'
    },
    {
      imagen: 'assets/fotos/recuerdo-4.jpeg',
      etiqueta: 'Tres meses después',
      descripcion: 'Mirando atrás con gratitud y hacia adelante con muchísimas ganas.'
    }
  ],

  // 5. Tres razones por las que te elijo (una por cada mes)
  razones: [
    {
      mes: 'Mes 01',
      titulo: 'Tu forma de ser',
      frase: 'Te elijo por la autenticidad con la que miras el mundo y por lo fácil que haces sentir cada conversación desde el primer día.'
    },
    {
      mes: 'Mes 02',
      titulo: 'Nuestra complicidad',
      frase: 'Te elijo porque contigo las risas salen solas, los silencios son cómodos y cualquier día gris cambia de color.'
    },
    {
      mes: 'Mes 03',
      titulo: 'Lo que construimos',
      frase: 'Te elijo hoy y cada día porque a tu lado todo tiene más sentido y me encanta la persona que soy cuando estoy contigo.'
    }
  ],

  // 6. Respuestas de la interacción "¿Volverías a elegirme?"
  respuestasEleccion: {
    milVeces: 'Y yo te volvería a elegir en cada vida, sin pensarlo dos veces. ❤️',
    obviamente: 'Sabía que dirías eso… y yo tampoco cambiaría estos 3 meses por nada del mundo. 💗'
  },

  // 7. Ruta de tu canción romántica en MP3 dentro de assets/audio/
  rutaAudio: 'assets/audio/cancion-romantic.mp3'
};

/* ==========================================================================
   INICIALIZACIÓN DE LA APLICACIÓN
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Inyectar nombres personalizados
  document.getElementById('gfNameHero').textContent = CONFIG.nombreNovia;
  document.getElementById('gfNameEnvelope').textContent = CONFIG.nombreNovia;
  document.getElementById('myNameFooter').textContent = CONFIG.miNombre;
  document.getElementById('letterDate').textContent = CONFIG.fechaCarta;

  // Configurar fuente de audio
  const bgMusic = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');
  const musicLabel = document.getElementById('musicLabel');
  bgMusic.src = CONFIG.rutaAudio;

  // ========================================================================
  // SISTEMA DE PARTÍCULAS, CORAZONES FLOTANTES Y FUEGOS ARTIFICIALES
  // ========================================================================
  const canvas = document.getElementById('particlesCanvas');
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const palette = ['#ffd6e5', '#ff4d79', '#e8c382', '#c8a2e8', '#fff9f6'];
  const ambientParticles = [];
  const burstParticles = [];
  let finaleMode = false;

  const ambientCount = prefersReducedMotion ? 10 : Math.min(34, Math.floor(width / 26));
  for (let i = 0; i < ambientCount; i++) {
    ambientParticles.push(createAmbientParticle(true));
  }

  function createAmbientParticle(randomY = false) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 20,
      size: 3 + Math.random() * 6,
      speedY: 0.28 + Math.random() * 0.55,
      speedX: (Math.random() - 0.5) * 0.35,
      wobble: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.45,
      color: palette[Math.floor(Math.random() * palette.length)],
      isHeart: Math.random() > 0.42
    };
  }

  function spawnHeartBurst(x, y, count = 24, firework = false) {
    if (prefersReducedMotion) return;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const velocity = firework ? 2.2 + Math.random() * 4.5 : 1.4 + Math.random() * 3.2;
      burstParticles.push({
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        size: firework ? 4 + Math.random() * 5 : 4 + Math.random() * 4,
        alpha: 1,
        decay: firework ? 0.014 + Math.random() * 0.01 : 0.018 + Math.random() * 0.012,
        color: palette[Math.floor(Math.random() * palette.length)],
        isHeart: Math.random() > 0.35,
        gravity: firework ? 0.045 : 0.02
      });
    }
  }

  function drawHeartShape(x, y, size, color, alpha) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = color;
    ctx.beginPath();
    const top = size * 0.3;
    ctx.moveTo(x, y + top);
    ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + top);
    ctx.bezierCurveTo(x - size / 2, y + (size + top) / 2, x, y + (size + top) / 1.4, x, y + size);
    ctx.bezierCurveTo(x, y + (size + top) / 1.4, x + size / 2, y + (size + top) / 2, x + size / 2, y + top);
    ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + top);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  let lastFireworkTime = 0;
  function renderCanvas(timestamp) {
    ctx.clearRect(0, 0, width, height);

    // Partículas y corazones ambientales
    for (let i = 0; i < ambientParticles.length; i++) {
      const p = ambientParticles[i];
      if (!prefersReducedMotion) {
        p.wobble += 0.02;
        p.y -= p.speedY * (finaleMode ? 1.45 : 1);
        p.x += p.speedX + Math.sin(p.wobble) * 0.25;
      }

      if (p.y < -20) {
        ambientParticles[i] = createAmbientParticle(false);
        continue;
      }

      if (p.isHeart) {
        drawHeartShape(p.x, p.y, p.size * 1.7, p.color, p.alpha);
      } else {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Fuegos artificiales suaves al llegar a la sección final
    if (finaleMode && !prefersReducedMotion && timestamp - lastFireworkTime > 1500) {
      lastFireworkTime = timestamp;
      const fx = width * (0.2 + Math.random() * 0.6);
      const fy = height * (0.18 + Math.random() * 0.35);
      spawnHeartBurst(fx, fy, 22, true);
    }

    // Explosiones interactivas
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const b = burstParticles[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += b.gravity;
      b.alpha -= b.decay;

      if (b.alpha <= 0) {
        burstParticles.splice(i, 1);
        continue;
      }

      if (b.isHeart) {
        drawHeartShape(b.x, b.y, b.size * 1.8, b.color, b.alpha);
      } else {
        ctx.save();
        ctx.globalAlpha = b.alpha;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    requestAnimationFrame(renderCanvas);
  }
  requestAnimationFrame(renderCanvas);

  // ========================================================================
  // CONTROL DE AUDIO (SIN AUTOPLAY FORZADO)
  // ========================================================================
  let isPlaying = false;

  async function toggleMusic(forcePlay = false) {
    try {
      if (forcePlay && !isPlaying) {
        await bgMusic.play();
        isPlaying = true;
      } else if (!forcePlay) {
        if (isPlaying) {
          bgMusic.pause();
          isPlaying = false;
        } else {
          await bgMusic.play();
          isPlaying = true;
        }
      }
      musicToggle.classList.toggle('is-playing', isPlaying);
      musicToggle.setAttribute('aria-pressed', String(isPlaying));
      musicLabel.textContent = isPlaying ? 'Sonando' : 'Música';
    } catch (err) {
      // Si el archivo MP3 aún no se ha colocado en assets/audio/, no rompe la app
      musicLabel.textContent = 'Sin audio';
    }
  }

  musicToggle.addEventListener('click', () => toggleMusic(false));

  // ========================================================================
  // 2. TRANSICIÓN DE PANTALLA DE BIENVENIDA
  // ========================================================================
  const welcomeScreen = document.getElementById('welcomeScreen');
  const openSurpriseBtn = document.getElementById('openSurpriseBtn');
  const mainStory = document.getElementById('mainStory');
  const scrollDownHint = document.getElementById('scrollDownHint');

  document.body.classList.add('is-locked');

  openSurpriseBtn.addEventListener('click', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 32, true);

    // Intenta iniciar la música tras la interacción explícita del usuario
    toggleMusic(true);

    welcomeScreen.classList.add('is-leaving');
    setTimeout(() => {
      welcomeScreen.style.display = 'none';
      welcomeScreen.hidden = true;
      document.body.classList.remove('is-locked');
      document.documentElement.style.overflowY = 'auto';
      document.body.style.overflowY = 'auto';
      document.body.style.touchAction = 'pan-y';
      mainStory.hidden = false;

      if (scrollDownHint) {
        scrollDownHint.classList.add('is-shown');

        const hideScrollHint = () => {
          if (window.scrollY > 15) {
            scrollDownHint.classList.remove('is-shown');
            window.removeEventListener('scroll', hideScrollHint);
            window.removeEventListener('touchmove', hideScrollHint);
          }
        };
        window.addEventListener('scroll', hideScrollHint, { passive: true });
        window.addEventListener('touchmove', hideScrollHint, { passive: true });
      }

      requestAnimationFrame(() => {
        mainStory.classList.add('is-visible');
        observeSections();
      });
    }, 750);
  });

  // ========================================================================
  // 3. CONTADOR EN TIEMPO REAL
  // ========================================================================
  const startDate = new Date(CONFIG.fechaInicio);
  const elMonths = document.getElementById('countMonths');
  const elDays = document.getElementById('countDays');
  const elHours = document.getElementById('countHours');
  const elMinutes = document.getElementById('countMinutes');
  const elSeconds = document.getElementById('countSeconds');
  const elStartLabel = document.getElementById('relationshipStartLabel');

  if (!Number.isNaN(startDate.getTime())) {
    const formattedStart = startDate.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    elStartLabel.textContent = `Desde el ${formattedStart} cada instante tiene otro brillo`;
  }

  function updateRelationshipCounter() {
    if (Number.isNaN(startDate.getTime())) return;

    const now = new Date();
    if (now < startDate) {
      elMonths.textContent = '0';
      elDays.textContent = '00';
      elHours.textContent = '00';
      elMinutes.textContent = '00';
      elSeconds.textContent = '00';
      return;
    }

    // Cálculo calendario exacto de meses + días restantes
    let months =
      (now.getFullYear() - startDate.getFullYear()) * 12 +
      (now.getMonth() - startDate.getMonth());

    const anchor = new Date(startDate);
    anchor.setMonth(startDate.getMonth() + months);

    if (anchor > now) {
      months -= 1;
      anchor.setMonth(startDate.getMonth() + months);
    }

    const diffMs = now - anchor;
    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    elMonths.textContent = String(months);
    elDays.textContent = String(days).padStart(2, '0');
    elHours.textContent = String(hours).padStart(2, '0');
    elMinutes.textContent = String(minutes).padStart(2, '0');
    elSeconds.textContent = String(seconds).padStart(2, '0');
  }

  updateRelationshipCounter();
  setInterval(updateRelationshipCounter, 1000);

  // ========================================================================
  // 4. CARTA INTERACTIVA CON EFECTO MÁQUINA DE ESCRIBIR
  // ========================================================================
  const envelopeBtn = document.getElementById('envelopeBtn');
  const envelopeHint = document.getElementById('envelopeHint');
  const letterPaper = document.getElementById('letterPaper');
  const letterTypedBody = document.getElementById('letterTypedBody');
  const letterSignature = document.getElementById('letterSignature');
  let letterOpened = false;

  envelopeBtn.addEventListener('click', () => {
    if (letterOpened) return;
    letterOpened = true;

    envelopeBtn.classList.add('is-open');
    envelopeBtn.setAttribute('aria-expanded', 'true');
    envelopeHint.textContent = 'Con todo mi corazón para ti';

    const rect = envelopeBtn.getBoundingClientRect();
    spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);

    setTimeout(() => {
      letterPaper.classList.add('is-visible');
      letterPaper.setAttribute('aria-hidden', 'false');
      typeLetterText(CONFIG.mensajeCarta);
    }, 450);
  });

  function typeLetterText(text) {
    letterSignature.textContent = `${CONFIG.firmaCarta} — ${CONFIG.miNombre}`;

    if (prefersReducedMotion) {
      letterTypedBody.textContent = text;
      letterSignature.classList.add('is-shown');
      return;
    }

    letterTypedBody.classList.add('is-typing');
    let index = 0;

    function step() {
      if (index < text.length) {
        letterTypedBody.textContent += text.charAt(index);
        index += 1;
        const char = text.charAt(index - 1);
        const delay = char === '.' || char === '\n' ? 95 : 26;
        setTimeout(step, delay);
      } else {
        letterTypedBody.classList.remove('is-typing');
        letterSignature.classList.add('is-shown');
      }
    }

    step();
  }

  // ========================================================================
  // 5. GALERÍA DE RECUERDOS + MODAL
  // ========================================================================
  const galleryGrid = document.getElementById('galleryGrid');
  const photoModal = document.getElementById('photoModal');
  const photoModalBackdrop = document.getElementById('photoModalBackdrop');
  const photoModalClose = document.getElementById('photoModalClose');
  const photoModalMedia = document.getElementById('photoModalMedia');
  const photoModalCaption = document.getElementById('photoModalCaption');

  CONFIG.recuerdos.forEach((item, idx) => {
    const card = document.createElement('article');
    card.className = 'memory-card';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Ver recuerdo: ${item.etiqueta}`);

    const frame = document.createElement('div');
    frame.className = 'memory-card__frame';

    const img = document.createElement('img');
    img.className = 'memory-card__img';
    img.src = item.imagen;
    img.alt = item.etiqueta;
    img.loading = 'lazy';

    // Si aún no existe la foto en assets/fotos/, muestra un marcador limpio
    img.addEventListener('error', () => {
      frame.innerHTML = `
        <div class="memory-placeholder">
          <span class="memory-placeholder__icon">📸</span>
          <span class="memory-placeholder__text">Espacio para nuestra foto #${idx + 1}</span>
          <span class="memory-placeholder__path">${item.imagen}</span>
        </div>
      `;
    });

    frame.appendChild(img);

    const body = document.createElement('div');
    body.className = 'memory-card__body';
    body.innerHTML = `
      <span class="memory-card__tag">${item.etiqueta}</span>
      <p class="memory-card__caption">${item.descripcion}</p>
    `;

    card.appendChild(frame);
    card.appendChild(body);

    const openCardModal = () => {
      photoModalMedia.innerHTML = '';
      const clone = frame.firstElementChild.cloneNode(true);
      photoModalMedia.appendChild(clone);
      photoModalCaption.textContent = `${item.etiqueta} — ${item.descripcion}`;
      photoModal.classList.add('is-open');
      photoModal.setAttribute('aria-hidden', 'false');
    };

    card.addEventListener('click', openCardModal);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCardModal();
      }
    });

    galleryGrid.appendChild(card);
  });

  function closePhotoModal() {
    photoModal.classList.remove('is-open');
    photoModal.setAttribute('aria-hidden', 'true');
  }

  photoModalClose.addEventListener('click', closePhotoModal);
  photoModalBackdrop.addEventListener('click', closePhotoModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && photoModal.classList.contains('is-open')) {
      closePhotoModal();
    }
  });

  // ========================================================================
  // 6. 3 RAZONES POR LAS QUE TE ELIJO (FLIP CARDS)
  // ========================================================================
  const reasonsGrid = document.getElementById('reasonsGrid');

  CONFIG.razones.forEach((reason, idx) => {
    const cardBtn = document.createElement('button');
    cardBtn.type = 'button';
    cardBtn.className = `flip-card flip-card--month${idx + 1}`;
    cardBtn.setAttribute('aria-pressed', 'false');
    cardBtn.setAttribute('aria-label', `${reason.mes}: ${reason.titulo}. Toca para voltear.`);

    cardBtn.innerHTML = `
      <div class="flip-card__inner">
        <div class="flip-card__face flip-card__front">
          <span class="flip-card__month-num">0${idx + 1}</span>
          <h3 class="flip-card__title">${reason.titulo}</h3>
          <span class="flip-card__tap">Toca para revelar ✨</span>
        </div>
        <div class="flip-card__face flip-card__back">
          <p class="flip-card__quote">“${reason.frase}”</p>
          <span class="flip-card__heart" aria-hidden="true">❤️</span>
        </div>
      </div>
    `;

    cardBtn.addEventListener('click', () => {
      const flipped = cardBtn.classList.toggle('is-flipped');
      cardBtn.setAttribute('aria-pressed', String(flipped));
      if (flipped) {
        const rect = cardBtn.getBoundingClientRect();
        spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 14);
      }
    });

    reasonsGrid.appendChild(cardBtn);
  });

  // ========================================================================
  // 7. INTERACCIÓN ESPECIAL: "¿VOLVERÍAS A ELEGIRME?"
  // ========================================================================
  const btnYesForever = document.getElementById('btnYesForever');
  const btnObviously = document.getElementById('btnObviously');
  const questionResponse = document.getElementById('questionResponse');

  function handleChoice(message, buttonEl) {
    questionResponse.textContent = message;
    questionResponse.classList.add('is-visible');
    const rect = buttonEl.getBoundingClientRect();
    spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
  }

  btnYesForever.addEventListener('click', () => {
    handleChoice(CONFIG.respuestasEleccion.milVeces, btnYesForever);
  });

  btnObviously.addEventListener('click', () => {
    handleChoice(CONFIG.respuestasEleccion.obviamente, btnObviously);
  });

  // ========================================================================
  // 8. SORPRESA FINAL Y OBSERVADORES DE SCROLL
  // ========================================================================
  const finaleHeartBtn = document.getElementById('finaleHeartBtn');
  const finaleSection = document.getElementById('finaleSection');

  finaleHeartBtn.addEventListener('click', () => {
    const rect = finaleHeartBtn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    spawnHeartBurst(cx, cy, 42, true);
    setTimeout(() => {
      spawnHeartBurst(width * 0.28, height * 0.35, 24, true);
      spawnHeartBurst(width * 0.72, height * 0.35, 24, true);
    }, 260);
  });

  function observeSections() {
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            if (entry.target === finaleSection) {
              finaleMode = true;
            }
          } else if (entry.target === finaleSection) {
            finaleMode = false;
          }
        });
      },
      { threshold: 0.18 }
    );

    revealEls.forEach((el) => observer.observe(el));
  }
});
