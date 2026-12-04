// Menu Mobile
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// FAQ Acordeão
document.querySelectorAll('.faq-question').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.faq-item').forEach((otherItem) => {
      otherItem.classList.remove('open');
      otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });

    if (!isOpen) {
      item.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
    }
  });
});

// Envio do formulário para o WhatsApp
const form = document.getElementById('appointment-form');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const tutor = document.getElementById('tutor').value.trim();
  const pet = document.getElementById('pet').value.trim();
  const bairro = document.getElementById('bairro').value.trim();
  const foco = document.getElementById('foco').value;

  
  const telefoneAtendimento = '5541992675564';

  const mensagem =
    `Olá! Gostaria de agendar um atendimento domiciliar em Curitiba.%0A%0A` +
    `*Tutor:* ${tutor}%0A` +
    `*Pet:* ${pet}%0A` +
    `*Bairro:* ${bairro}%0A` +
    `*Foco:* ${foco}`;

  const url = `https://wa.me/5541992675564?text=${mensagem}`;
  window.open(url, '_blank');
});
