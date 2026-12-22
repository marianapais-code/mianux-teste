// Menu do telemóvel
const menu = document.querySelector('.menu');
document.querySelector('.abrir').addEventListener('click', () => menu.showModal());
menu.querySelectorAll('.fechar, a').forEach(e => e.addEventListener('click', () => menu.close()));
matchMedia('(min-width:900px)').addEventListener('change', () => menu.close());

// Carrosséis: sem JavaScript, as imagens aparecem todas, umas a seguir às outras
document.querySelectorAll('.carrossel').forEach(c => {
  const itens = [...c.querySelectorAll('li')];
  const contador = c.querySelector('.contador');
  let atual = 0;
  const mostrar = n => {
    atual = (n + itens.length) % itens.length;
    itens.forEach((li, i) => { li.hidden = i !== atual; });
    contador.textContent = `${atual + 1} / ${itens.length}`;
    // Carrega já a imagem seguinte, para não haver espera
    itens[(atual + 1) % itens.length].querySelector('img').loading = 'eager';
  };
  c.querySelector('.ant').addEventListener('click', () => mostrar(atual - 1));
  c.querySelector('.seg').addEventListener('click', () => mostrar(atual + 1));
  c.querySelector('.controlos').hidden = false;
  c.classList.add('ativo');
  mostrar(0);
});
