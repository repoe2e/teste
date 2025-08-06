function abrirFormulario() {
  esconderTodos();
  document.getElementById('formulario').classList.remove('hidden');
}

function abrirLogin() {
  esconderTodos();
  document.getElementById('login').classList.remove('hidden');
}

function cancelar() {
  esconderTodos();
  document.getElementById('main-menu').classList.remove('hidden');
}

function esconderTodos() {
  document.getElementById('formulario').classList.add('hidden');
  document.getElementById('login').classList.add('hidden');
  document.getElementById('usuario').classList.add('hidden');
  document.getElementById('main-menu').classList.add('hidden');
}

// Salvar conta
document.getElementById('contaForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const conta = {
    nome: this.nome.value,
    cpf: this.cpf.value,
    telefone: this.telefone.value,
    endereco: this.endereco.value,
    email: this.email.value,
    senha: this.senha.value || "123456"
  };

  localStorage.setItem('conta', JSON.stringify(conta));
  alert('Conta criada com sucesso!');
  this.reset();
  cancelar();
});

// Login
document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const identificador = this.identificador.value.trim();
  const senha = this.senha.value;
  const conta = JSON.parse(localStorage.getItem('conta'));

  if (!conta) {
    alert('Nenhuma conta registrada.');
    return;
  }

  if ((conta.email === identificador || conta.cpf === identificador) && conta.senha === senha) {
    esconderTodos();
    document.getElementById('usuario').classList.remove('hidden');
  } else {
    alert('Dados inválidos!');
  }

  this.reset();
});

// Sair
function sair() {
  cancelar();
}
