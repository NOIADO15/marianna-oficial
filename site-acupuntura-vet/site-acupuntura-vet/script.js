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

  
  const telefoneAtendimento = '554199675564';

  const mensagem =
    `Olá! Gostaria de agendar um atendimento domiciliar em Curitiba.%0A%0A` +
    `*Tutor:* ${tutor}%0A` +
    `*Pet:* ${pet}%0A` +
    `*Bairro:* ${bairro}%0A` +
    `*Foco:* ${foco}`;

  const url = `https://wa.me/5541992675564?text=${mensagem}`;
  window.open(url, '_blank');
});
const SUPABASE_URL = 'https://mfgbeazrgtzwrmbrtbeb.supabase.co';
const SUPABASE_KEY = 'sb_publishable_NZ3HZYnRp5t7EAhk-dzVpA_g8DKjS9y';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

async function carregarAvaliacoes() {
  const grid = document.getElementById('grid-avaliacoes');
  if (!grid) return;

  const { data, error } = await supabaseClient
    .from('avaliacoes')
    .select('*')
    .eq('aprovado', true)
    .order('criado_em', { ascending: false });

  if (error) {
    console.error('Erro ao carregar avaliações:', error);
    grid.innerHTML = '<p>Não foi possível carregar as avaliações no momento.</p>';
    return;
  }

  if (!data || data.length === 0) {
    grid.innerHTML = '<p>Em breve teremos novas histórias e avaliações aqui.</p>';
    return;
  }

  grid.innerHTML = data.map((item) => {
    const estrelas = '⭐'.repeat(item.nota || 5);
    const blocoFoto = item.foto_url
      ? `<div class="foto-atendimento"><img src="${item.foto_url}" alt="Atendimento de ${item.pet}"></div>`
      : '';
    const blocoTexto = `
      <div class="conteudo-avaliacao">
        <div class="estrelas">${estrelas}</div>
        <p class="texto-avaliacao">"${item.comentario}"</p>
        <span class="autor-avaliacao">— ${item.tutor} (Pet: ${item.pet})</span>
      </div>
    `;

    const conteudoCard = item.posicao_foto === 'bottom'
      ? blocoTexto + blocoFoto
      : blocoFoto + blocoTexto;

    return `<article class="card-avaliacao">${conteudoCard}</article>`;
  }).join('');
}

const formAvaliacao = document.getElementById('form-avaliacao');
if (formAvaliacao) {
  formAvaliacao.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('btn-enviar-avaliacao');
    const msg = document.getElementById('msg-status-avaliacao');

    btn.disabled = true;
    msg.textContent = 'A enviar...';

    const novaAvaliacao = {
      tutor: document.getElementById('tutor').value.trim(),
      pet: document.getElementById('pet').value.trim(),
      nota: parseInt(document.getElementById('nota').value, 10),
      comentario: document.getElementById('comentario').value.trim(),
      aprovado: false
    };

    const { error } = await supabaseClient
      .from('avaliacoes')
      .insert([novaAvaliacao]);

    if (error) {
      console.error('Erro ao enviar:', error);
      msg.textContent = 'Erro ao enviar avaliação. Tente novamente.';
      msg.style.color = 'red';
    } else {
      msg.textContent = 'Avaliação enviada com sucesso! Obrigado pelo carinho.';
      msg.style.color = 'green';
      formAvaliacao.reset();
    }

    btn.disabled = false;
  });
}

document.addEventListener('DOMContentLoaded', carregarAvaliacoes);
