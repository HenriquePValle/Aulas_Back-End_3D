const aluno = {
    nome: "Matheus",
    notas: [5.2, 4.2, 6.0],
    media: 0.0,
    situacao: "",
    calculaMedia: function (){
        this.media = (this.notas[0] + 
            this.notas[1] + this.notas[2]) / 3;
        this.situacao = this.media < 6 ? 
            "Reprovado" : "Aprovado";
    }
};
console.log(aluno.nome);
aluno.calculaMedia();
console.log(aluno);
aluno.nome = "Gustavo";
aluno.notas[1] = 7.0;
aluno.calculaMedia();
console.log(aluno);