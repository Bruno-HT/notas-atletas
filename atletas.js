let atletas = [
  {
    nome: "Ana",
    sobrenome: "Silva",
    notas: [7.5, 8.0, 6.5, 9.0, 7.0]
  },
  {
    nome: "Bruno",
    sobrenome: "Costa",
    notas: [5.0, 6.5, 7.0, 8.0, 5.5]
  },
  {
    nome: "Carla",
    sobrenome: "Mendes",
    notas: [9.0, 9.5, 10.0, 8.5, 9.0]
  },
  {
    nome: "Daniel",
    sobrenome: "Oliveira",
    notas: [4.0, 5.0, 6.0, 7.0, 4.5]
  },
  {
    nome: "Elisa",
    sobrenome: "Ferreira",
    notas: [8.5, 7.5, 8.0, 9.0, 10.0]
  }
];

atletas.forEach(function(atleta){
	const notasOrdenadas = atleta.notas.sort((a, b) => a-b);
    const notasValidas = notasOrdenadas.slice(1, 4);
    atleta.notasValidas = notasValidas;
    const soma = atleta.notasValidas.reduce(function (total, nota){
        return total + nota;
    }, 0)
    atleta.media = soma / atleta.notasValidas.length;
});

console.log("---Relatório dos Atletas---");

atletas.forEach(function (atleta) {
    console.log(`Nome: ${atleta.nome} ${atleta.sobrenome}`);
    console.log(`Notas Obtidas: ${atleta.notas}`);
    console.log(`Média Válida: ${atleta.media}`);
    console.log("")
})