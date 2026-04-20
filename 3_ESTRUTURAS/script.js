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

function idade() {
  const idade = document.getElementById("idade").value;
  if (idade) {
    document.getElementById("idade").innerText = `Olá, ${idade}!`;
  }
  else {
    document.getElementById("idade").innerText = "Por favor, digite sua idade!";
  }
}

// function mudarNome() {
//   const nome = document.getElementById("mudarNome").value;
//   if (nome) {
//     document.getElementById("mensagemSaudacao").innerText = `Olá, ${nome}!`;
//   }
//   else {
//     document.getElementById("mensagemSaudacao").innerText = "Por favor, digite seu nome!";
//   }
// }
