class AlunoController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    this.view.bindCadastrar(() => this.handleCadastrar());
  }

  handleCadastrar() {
    const { nome, notaProva, notaTrabalho } = this.view.obterDadosFormulario();
    const validacao = this.model.validarDados(nome, notaProva, notaTrabalho);

    if (!validacao.valido) {
      this.view.exibirAlerta(validacao.mensagem);
      return;
    }

    const novoAluno = this.model.adicionarAluno(nome, notaProva, notaTrabalho);

    this.view.adicionarLinhaTabela(novoAluno, (id) => {
      this.model.removerAluno(id);
    });

    this.view.limparFormulario();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new AlunoController(new AlunoModel(), new AlunoView());
});
