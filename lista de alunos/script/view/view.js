class AlunoView {
  constructor() {
    this.nomeInput = document.getElementById('nome');
    this.provaInput = document.getElementById('prova');
    this.trabalhoInput = document.getElementById('trabalho');
    this.cadastroBtn = document.getElementById('cadastro');
    this.tabela = document.getElementById('tabela_aluno');
  }

  obterDadosFormulario() {
    return {
      nome: this.nomeInput.value,
      notaProva: parseFloat(this.provaInput.value),
      notaTrabalho: parseFloat(this.trabalhoInput.value)
    };
  }

  limparFormulario() {
    this.nomeInput.value = '';
    this.trabalhoInput.value = '';
    this.provaInput.value = '';
    this.nomeInput.focus();
  }

  exibirAlerta(mensagem) {
    alert(mensagem);
  }

  adicionarLinhaTabela(aluno, onExcluir) {
    const linha = document.createElement('tr');
    const nomeTd = document.createElement('td');
    const provaTd = document.createElement('td');
    const trabalhoTd = document.createElement('td');
    const mediaTd = document.createElement('td');
    const acaoTd = document.createElement('td');

    nomeTd.textContent = aluno.nome;
    trabalhoTd.textContent = aluno.notaTrabalho.toFixed(1);
    provaTd.textContent = aluno.notaProva.toFixed(1);
    mediaTd.textContent = aluno.media.toFixed(1);
    acaoTd.textContent = aluno.acao;

    const btnExcluir = document.createElement('button');
    btnExcluir.type = 'button';
    btnExcluir.textContent = 'excluir';
    btnExcluir.classList.add('btn-Excluir');

    btnExcluir.addEventListener('click', () => {
      linha.remove();
      if (onExcluir) onExcluir(aluno.id);
    });

    acaoTd.appendChild(btnExcluir);

    linha.appendChild(nomeTd);
    linha.appendChild(trabalhoTd);
    linha.appendChild(provaTd);
    linha.appendChild(mediaTd);
    linha.appendChild(acaoTd);

    this.tabela.appendChild(linha);
  }

  bindCadastrar(handler) {
    this.cadastroBtn.addEventListener('click', handler);
  }
}
