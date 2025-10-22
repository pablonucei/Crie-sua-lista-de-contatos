const form = document.getElementById('form-contato');
const tabela = document.querySelector('#tabela-contatos tbody');

 
form.addEventListener('submit', function(event) {
  event.preventDefault(); 

  
  const nome = document.getElementById('nome').value.trim();
  const telefone = document.getElementById('telefone').value.trim();

  
  if (nome === '' || telefone === '') {
    alert('Por favor, preencha os dois campos.');
    return;
  }

 
  const novaLinha = tabela.insertRow();

  
  const celulaNome = novaLinha.insertCell(0);
  const celulaTelefone = novaLinha.insertCell(1);

  celulaNome.textContent = nome;
  celulaTelefone.textContent = telefone;

 
  
  form.reset();
  
});