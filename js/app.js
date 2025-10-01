let amigos = [];

function adicionar() {
  const input = document.getElementById('nome-amigo');
  const nome = input.value.trim();
  
  if (nome === '') {
    alert('Por favor, digite um nome!');
    return;
  }
  
  if (amigos.includes(nome)) {
    alert('Este amigo já foi adicionado!');
    return;
  }
  
  amigos.push(nome);
  atualizarLista();
  input.value = '';
  input.focus();
}

function atualizarLista() {
  const lista = document.getElementById('lista-amigos');
  lista.innerHTML = amigos.join(', ');
}

function embaralhar(lista) {
  for (let indice = lista.length; indice; indice--) {
    const indiceAleatorio = Math.floor(Math.random() * indice);
    [lista[indice - 1], lista[indiceAleatorio]] = [lista[indiceAleatorio], lista[indice - 1]];
  }
}

function sortear() {
  if (amigos.length < 3) {
    alert('Adicione pelo menos 3 amigos para fazer o sorteio!');
    return;
  }
  
  let resultado = [];
  let tentativas = 0;
  const maxTentativas = 100;
  
  while (tentativas < maxTentativas) {
    const sorteio = [...amigos];
    embaralhar(sorteio);
    resultado = [];
    let valido = true;
    
    for (let i = 0; i < amigos.length; i++) {
      if (amigos[i] === sorteio[i]) {
        valido = false;
        break;
      }
      resultado.push(`${amigos[i]} → ${sorteio[i]}`);
    }
    
    if (valido) break;
    tentativas++;
  }
  
  const listaSorteio = document.getElementById('lista-sorteio');
  listaSorteio.innerHTML = resultado.join('<br>');
}

function reiniciar() {
  amigos = [];
  document.getElementById('lista-amigos').innerHTML = '';
  document.getElementById('lista-sorteio').innerHTML = '';
  document.getElementById('nome-amigo').value = '';
}