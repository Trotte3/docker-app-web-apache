let cliques = 0;

document.getElementById('botao').addEventListener('click', () => {
  cliques++;
  document.getElementById('cliques').textContent = cliques;
});

document.getElementById('tema').addEventListener('click', () => {
  document.body.classList.toggle('claro');
});

document.getElementById('data').textContent = new Date().toLocaleDateString('pt-BR');
