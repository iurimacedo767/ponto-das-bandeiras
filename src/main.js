
import './style.css';

const PEDIZAP = 'https://pontodasbandeiras.pedizap.com.br/';

// ELEMENTOS
const header = document.getElementById('hd');
const parallax = document.getElementById('par');
const marquee = document.getElementById('mq');

const deliveryModal = document.getElementById('deliveryModal');
const continueOrder = document.getElementById('continueOrder');

let previousFocus = null;

// AVISO DE RETIRADA
function openDeliveryNotice() {
  if (!deliveryModal) {
    window.alert(
      'Atenção! Não fazemos entregas. Os pedidos são somente para retirada no local.'
    );

    if (window.confirm('Deseja continuar para o PediZap?')) {
      window.open(PEDIZAP, '_blank', 'noopener,noreferrer');
    }

    return;
  }

  previousFocus = document.activeElement;

  deliveryModal.hidden = false;
  document.body.style.overflow = 'hidden';

  continueOrder?.focus();
}

function closeDeliveryNotice() {
  if (!deliveryModal) return;

  deliveryModal.hidden = true;
  document.body.style.overflow = '';

  if (previousFocus instanceof HTMLElement) {
    previousFocus.focus();
  }
}

// TODOS OS BOTÕES DO PEDIZAP
document.querySelectorAll('[data-pedizap]').forEach(link => {
  link.href = '#';
  link.removeAttribute('target');

  link.addEventListener('click', event => {
    event.preventDefault();
    openDeliveryNotice();
  });
});

// CONTINUAR PARA O PEDIZAP
continueOrder?.addEventListener('click', () => {
  window.open(PEDIZAP, '_blank', 'noopener,noreferrer');
  closeDeliveryNotice();
});

// FECHAR O AVISO
document.querySelectorAll('[data-close-delivery]').forEach(button => {
  button.addEventListener('click', closeDeliveryNotice);
});

// FECHAR COM ESC
document.addEventListener('keydown', event => {
  if (
    event.key === 'Escape' &&
    deliveryModal &&
    !deliveryModal.hidden
  ) {
    closeDeliveryNotice();
  }
});

// TEXTO ANIMADO
if (marquee) {
  const words = [
    'Boa comida',
    'Desde 2020',
    'Grandes jogos',
    'Happy hour',
    'Momentos especiais',
    'Um ponto de encontro',
    'Barueri'
  ];

  const content = words
    .map(word => `<span>${word}</span>`)
    .join('');

  marquee.innerHTML = content.repeat(4);
}

// ACESSIBILIDADE: MOVIMENTO REDUZIDO
const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

// CABEÇALHO E PARALLAX
let ticking = false;

window.addEventListener(
  'scroll',
  () => {
    if (ticking) return;

    ticking = true;

    requestAnimationFrame(() => {
      const position = window.scrollY;

      header?.classList.toggle('sc', position > 30);

      if (!reduceMotion && parallax && position < 900) {
        parallax.style.transform =
          `translateY(${-position * 0.06}px)`;
      }

      ticking = false;
    });
  },
  { passive: true }
);

// ANIMAÇÕES DE ENTRADA
if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('v');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.rv').forEach((element, index) => {
    element.style.transitionDelay = `${(index % 3) * 90}ms`;
    revealObserver.observe(element);
  });

  // DESTAQUE DA NAVEGAÇÃO
  const navLinks = [
    ...document.querySelectorAll('nav a:not(.btn)')
  ];

  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle(
              'on',
              link.getAttribute('href') === `#${entry.target.id}`
            );
          });
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );

  document.querySelectorAll('main section').forEach(section => {
    sectionObserver.observe(section);
  });
} else {
  document.querySelectorAll('.rv').forEach(element => {
    element.classList.add('v');
  });
}
