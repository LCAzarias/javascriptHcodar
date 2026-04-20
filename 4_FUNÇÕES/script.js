let nome = "LUIS";

document.getElementById("titulo").textContent = "FUNÇÕES EM JAVASCRIPT - " + nome;


/*function minhaFuncao() {
    console.log("Olá, eu sou uma função - de novo!");
}   
minhaFuncao(); // Chama a função para executar o código dentro dela

const funcaoVariavel = function() {
    console.log("Eu sou uma função atribuída a uma variável!");
}
funcaoVariavel();

function funcaoArgumento(txt){
    console.log(`ìmprimindo: ${txt}`)
}

funcaoArgumento("Imprimindo algo"); 

/* const a = 10;
const b = 20;
const c = 30;

function soma(n1, n2){
    return n1 + n2;
}
 
const resultado = soma(a, c);

console.log(resultado); */

//escopo//

/* let x = 25
function escopoFuncao(){
    let x = 10
    console.log(`dentro da funcao: ${x}`)

}
x = 50;
escopoFuncao();
console.log(`fora da funcao: ${x}`); */

/* const estaArrow = () => {
    console.log("Eu sou uma função arrow!");
}
estaArrow();

const parOuImpar = (num) => {
    if(num % 2 === 0){
        
        return 'Pares'; // Encerra a função aqui, não executando o código abaixo
    }else{
        return 'Impar';
    }                           

}

let res = parOuImpar(4);

console.log(res); 

let V = function (x){
    return x ** 3
}

console.log(V(5));*/

const numComp = (x) => {
    if(x > 0){
        return 'Positivo';
    }else if(x < 0){
        return 'Negativo';
    }else{
        return 'Zero';
    }
}

 console.log(numComp(-10));

const saudacao = (name) => {
    if (!name){
        console.log("Olá, visitante!");
    
    }else{
        console.log(`Olá, ${name}!`);
        return name;
    }               
    }
saudacao();
saudacao("Maria");
