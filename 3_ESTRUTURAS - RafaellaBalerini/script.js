// 1 - variáveis
// let nome = "Luis";
// console.log(nome);
// nome = "Luis Carlos";
// console.log(nome);
// const idade = 62;
// console.log(idade);

function identifica() {
  const nome = document.getElementById("identifica").value;
  if (nome) {
    document.getElementById("mensagemSaudacao").innerText = `Olá, ${nome}!`;
  }
  else {
    document.getElementById("mensagemSaudacao").innerText = "Por favor, digite seu nome!";
  }
}

function exibirIdade() {
  const idade = document.getElementById("inputIdade").value;
  if (idade) {
    document.getElementById("exibirIdadeResultado").innerText = `Sua Idade é: ${idade}`;
  }
  else {
    document.getElementById("exibirIdadeResultado").innerText = "Por favor, digite sua idade!";
  }
}
 console.log(Math.max(10, 2, 5, 35)); // Retorna o maior número
// function mudarNome() {
//   const nome = document.getElementById("mudarNome").value;
//   if (nome) {
//     document.getElementById("mensagemSaudacao").innerText = `Olá, ${nome}!`;
//   }
//   else {
//     document.getElementById("mensagemSaudacao").innerText = "Por favor, digite seu nome!";
//   }
// }
