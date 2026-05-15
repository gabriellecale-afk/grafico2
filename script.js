let alunos = [];
let grafico;
let alunoEditandoIndex = null; 

document.addEventListener("DOMContentLoaded", () => {
  let ctx = document.getElementById("grafico").getContext("2d");

  grafico = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: [],
      datasets: [{
        label: "Média dos Alunos",
        data: [],
        backgroundColor: [],
        borderColor: [],
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: {
            color: "#333",
            font: { size: 14, weight: "bold" }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 10,
          ticks: { color: "#333" }
        },
        x: {
          ticks: { color: "#333" }
        }
      }
    }
  });
});

document.getElementById("formAluno").addEventListener("submit", function(event){
  event.preventDefault();

  let nome = document.getElementById("nome").value;
  let nota1 = Number(document.getElementById("nota1").value);
  let nota2 = Number(document.getElementById("nota2").value);
  let nota3 = Number(document.getElementById("nota3").value);
  let nota4 = Number(document.getElementById("nota4").value);

  let media = (nota1 + nota2 + nota3 + nota4) / 4;
  let situacao;

  if(media >= 7){
    situacao = "Aprovado";
  } else if(media >= 5){
    situacao = "Recuperação";
  } else {
    situacao = "Reprovado";
  }

  if (alunoEditandoIndex !== null) {
    alunos[alunoEditandoIndex] = { nome, nota1, nota2, nota3, nota4, media, situacao };
    alunoEditandoIndex = null; // Reseta o estado de edição
    document.getElementById("btnSubmeter").innerText = "Cadastrar Aluno";
  } else {
    alunos.push({ nome, nota1, nota2, nota3, nota4, media, situacao });
  }

  atualizarTabela();
  atualizarGrafico();

  document.getElementById("formAluno").reset();
});

function atualizarTabela(){
  let tabela = document.getElementById("tabelaAlunos");
  tabela.innerHTML = "";

  alunos.forEach(function(aluno, index){
    let classeLinha = "";

    if(aluno.situacao === "Aprovado"){
      classeLinha = "aprovado";
    } else if(aluno.situacao === "Reprovado"){
      classeLinha = "reprovado";
    } else {
      classeLinha = "recuperacao";
    }

    tabela.innerHTML += `
      <tr class="${classeLinha}">
        <td>${aluno.nome}</td>
        <td>${aluno.nota1}</td>
        <td>${aluno.nota2}</td>
        <td>${aluno.nota3}</td>
        <td>${aluno.nota4}</td>
        <td>${aluno.media.toFixed(1)}</td>
        <td>${aluno.situacao}</td>
        <td>
          <button class="btn-editar" onclick="prepararEdicao(${index})">Editar</button>
        </td>
      </tr>
    `;
  });
}

function prepararEdicao(index) {
  let aluno = alunos[index];

  document.getElementById("nome").value = aluno.nome;
  document.getElementById("nota1").value = aluno.nota1;
  document.getElementById("nota2").value = aluno.nota2;
  document.getElementById("nota3").value = aluno.nota3;
  document.getElementById("nota4").value = aluno.nota4;

  document.getElementById("btnSubmeter").innerText = "Salvar Alterações";
 
  alunoEditandoIndex = index;

  document.getElementById("formAluno").scrollIntoView({ behavior: 'smooth' });
}

function atualizarGrafico(){
  if (!grafico) return;

  grafico.data.labels = alunos.map(aluno => aluno.nome);
  grafico.data.datasets[0].data = alunos.map(aluno => aluno.media);

  grafico.data.datasets[0].backgroundColor = alunos.map(aluno => {
    if(aluno.media >= 7) return 'rgba(46, 204, 113, 0.7)';
    if(aluno.media >= 5) return 'rgba(241, 196, 15, 0.7)';
    return 'rgba(231, 76, 60, 0.7)';
  });

  grafico.data.datasets[0].borderColor = alunos.map(aluno => {
    if(aluno.media >= 7) return 'rgba(46, 204, 113, 1)';
    if(aluno.media >= 5) return 'rgba(241, 196, 15, 1)';
    return 'rgba(231, 76, 60, 1)';
  });

  grafico.update();
}