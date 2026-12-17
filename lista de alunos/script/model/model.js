class AlunoModel {
  constructor() {
    this.alunos = [];
  }

  validarDados(nome, notaProva, notaTrabalho) {
    if (!nome.trim() || isNaN(notaProva) || isNaN(notaTrabalho)) {
      return { valido: false, mensagem: 'DIGITE TUDO ' };
    }
    if (notaProva > 10 || notaTrabalho > 10 || notaProva < 0 || notaTrabalho < 0) {
      return { valido: false, mensagem: 'nota invalida' };
    }
    return { valido: true };
  }

  calcularMedia(notaProva, notaTrabalho) {
    if (typeof media === 'function') {
      return media(notaProva, notaTrabalho);
    }
    return (notaProva + notaTrabalho) / 2;
  }

  determinarAcao(mediaNota) {
    if (typeof acao === 'function') {
      return acao(mediaNota);
    }
    return mediaNota >= 6 ? 'Aprovado' : 'Reprovado';
  }

  adicionarAluno(nome, notaProva, notaTrabalho) {
    const mediaNota = this.calcularMedia(notaProva, notaTrabalho);
    const acaoFazer = this.determinarAcao(mediaNota);

    const aluno = {
      id: Date.now() + Math.random(),
      nome: nome.trim(),
      notaProva,
      notaTrabalho,
      media: mediaNota,
      acao: acaoFazer
    };

    this.alunos.push(aluno);
    return aluno;
  }

  removerAluno(id) {
    this.alunos = this.alunos.filter(aluno => aluno.id !== id);
  }
}
