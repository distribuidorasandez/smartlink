/**
 * DISTRIBUIDORA DE CALZADO SANDEZ - SMARTLINK INTERACTIVITY & ANIMATIONS
 */

document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // =========================================================================
  // 0. DYNAMIC STORE STATUS (BASED ON SCHEDULE: LUN-SAB 9:00 - 18:00 COT)
  // =========================================================================
  const statusScheduleEl = document.getElementById('store-schedule-status');
  if (statusScheduleEl) {
    // Current time in Colombia (UTC-5)
    const now = new Date();
    const utcHours = now.getUTCHours();
    const cotHours = (utcHours - 5 + 24) % 24;
    const utcDay = now.getUTCDay();
    // Sunday is 0
    const isSunday = utcDay === 0;
    const isOpen = !isSunday && cotHours >= 9 && cotHours < 18;

    if (isOpen) {
      statusScheduleEl.innerHTML = 'Abierto ahora &bull; Lun - Sáb 9 AM - 6 PM &bull; Cali';
    } else {
      statusScheduleEl.innerHTML = 'Mayorista de Calzado &bull; Lun - Sáb 9 AM - 6 PM &bull; Cali';
    }
  }

  // =========================================================================
  // 1. 3D TILT & RADIAL CURSOR GLOW ON CARDS
  // =========================================================================
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Update CSS variables for radial shine spotlight
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      // Subtle 3D tilt calculation
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4.5;
      const rotateY = ((x - centerX) / centerX) * 4.5;

      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px) scale(1.012)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // =========================================================================
  // 2. HOVER / TOUCH POPUP FOR UBER, DIDI & YANGO
  // =========================================================================
  const transportPopup = document.getElementById('transport-popup');
  const infoTrigger = document.getElementById('info-trigger');
  const popupClose = document.getElementById('popup-close');
  const locationGroup = document.getElementById('location-group');

  // Allow tapping the "Uber / DiDi / Yango" badge on mobile without opening the link immediately
  if (infoTrigger && transportPopup) {
    infoTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      transportPopup.classList.toggle('is-active');
    });
  }

  if (popupClose && transportPopup) {
    popupClose.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      transportPopup.classList.remove('is-active');
    });
  }

  // Close popup when clicking outside on touch devices
  document.addEventListener('click', (e) => {
    if (transportPopup && locationGroup && !locationGroup.contains(e.target)) {
      transportPopup.classList.remove('is-active');
    }
  });

  // =========================================================================
  // 3. COPY DESTINATION NAME & STORE ADDRESS
  // =========================================================================
  const STORE_SEARCH_NAME = 'Distribuidora de Calzado Sandez';
  const STORE_ADDRESS = 'Cl. 12 #7-21 Local 2-23, Comuna 3, Cali, Valle del Cauca';
  const copyStoreNameEl = document.getElementById('copy-store-name');
  const copyAddressBtn = document.getElementById('copy-address-btn');
  const btnCopyDest = document.getElementById('btn-copy-dest');
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  let toastTimeout;

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  async function copyText(text, successMsg, e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      // Fallback copy
      const input = document.createElement('input');
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      showToast(successMsg);
    }
  }

  if (copyStoreNameEl) {
    copyStoreNameEl.addEventListener('click', (e) => {
      copyText(STORE_SEARCH_NAME, '¡"Distribuidora de Calzado Sandez" copiado para tu transporte!', e);
    });
  }

  if (btnCopyDest) {
    btnCopyDest.addEventListener('click', (e) => {
      copyText(STORE_SEARCH_NAME, '¡"Distribuidora de Calzado Sandez" copiado para tu transporte!', e);
    });
  }

  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', (e) => {
      copyText(STORE_ADDRESS, '¡Dirección copiada: Cl. 12 #7-21 Local 2-23!', e);
    });
  }

  // =========================================================================
  // 4. SHARE SMARTLINK BUTTON
  // =========================================================================
  const btnShare = document.getElementById('btn-share');
  if (btnShare) {
    btnShare.addEventListener('click', async () => {
      const shareData = {
        title: 'Distribuidora de Calzado Sandez',
        text: 'Encuéntranos en Cali, contáctanos por WhatsApp (+57 317 4196677) y síguenos en redes oficiales.',
        url: window.location.href
      };

      if (navigator.share && window.location.protocol.startsWith('http')) {
        try {
          await navigator.share(shareData);
        } catch {
          // User cancelled share
        }
      } else {
        try {
          await navigator.clipboard.writeText(window.location.href);
          showToast('¡Enlace de la página copiado al portapapeles!');
        } catch {
          showToast('Comparte esta página con tus amigos');
        }
      }
    });
  }

  // =========================================================================
  // 5. AMBIENT FLOATING GOLD PARTICLES CANVAS
  // =========================================================================
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const PARTICLE_COUNT = 28;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.9 + 0.6,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -Math.random() * 0.45 - 0.12,
      alpha: Math.random() * 0.55 + 0.15
    }));

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(253, 230, 138, ${p.alpha})`;
        ctx.fill();
      }

      requestAnimationFrame(animateParticles);
    }

    animateParticles();
  }
});
