document.addEventListener('DOMContentLoaded', function () {
  const img = document.getElementById('minhaImagem');
  if (!img) { console.error('Elemento #minhaImagem não encontrado'); return; }

  // estado inicial
  img.dataset.estado = 'fechado';

  img.addEventListener('click', function () {
    if (img.dataset.estado === 'fechado') {
      img.src = 'presente-aberto.gif';
      img.dataset.estado = 'aberto';
    } else {
      img.src = 'presente-fechado.gif';
      img.dataset.estado = 'fechado';
    }
  });

  console.log('JS carregado e listener aplicado.');
});
