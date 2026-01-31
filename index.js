/* ============================
   7) Efeito Spotlight (Mouse Follow)
============================ */
function initSpotlight() {
  // Cria o elemento de spotlight se não existir
  const spot = document.createElement('div');
  spot.className = 'mouse-spotlight';
  document.body.appendChild(spot);

  window.addEventListener('mousemove', (e) => {
    // Usa requestAnimationFrame para performance suave
    requestAnimationFrame(() => {
      spot.style.left = `${e.clientX}px`;
      spot.style.top = `${e.clientY}px`;
    });
  });
}

/* ============================
   8) Micro-interação 3D nos Cards
============================ */
function initTiltEffect() {
  const cards = $$(".project-card, .contact-card");
  
  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10; // Sensibilidade
      const rotateY = (centerX - x) / 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener("mouseleave", () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });
}

/* ============================
   9) Efeito de Digitação (Hero)
============================ */
function initTypewriter(elementSelector, textArray) {
  const el = $(elementSelector);
  if (!el) return;

  let loopNum = 0;
  let isDeleting = false;
  let txt = '';
  const period = 2000;

  function tick() {
    let i = loopNum % textArray.length;
    let fullTxt = textArray[i];

    if (isDeleting) {
      txt = fullTxt.substring(0, txt.length - 1);
    } else {
      txt = fullTxt.substring(0, txt.length + 1);
    }

    el.innerHTML = `<span class="wrap">${txt}</span>`;

    let delta = 200 - Math.random() * 100;
    if (isDeleting) delta /= 2;

    if (!isDeleting && txt === fullTxt) {
      delta = period;
      isDeleting = true;
    } else if (isDeleting && txt === '') {
      isDeleting = false;
      loopNum++;
      delta = 500;
    }

    setTimeout(tick, delta);
  }
  tick();
}

/* ============================
   INIT ATUALIZADO
============================ */
document.addEventListener("DOMContentLoaded", () => {
  initStaggerCards();
  initRevealOnScroll();
  initHeaderOnScroll();
  initScrollSpy();
  initBackToTop();
  initSmoothScrollOffset();
  
  // Novos efeitos:
  initSpotlight();
  initTiltEffect();
  
  // Exemplo de uso do Typewriter (ajuste o seletor conforme seu HTML)
  // initTypewriter('.hero-title-dynamic', ["Desenvolvedor Fullstack", "UI/UX Designer", "Freelancer"]);
});