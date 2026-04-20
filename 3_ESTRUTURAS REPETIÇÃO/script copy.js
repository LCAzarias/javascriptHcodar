
function nome() {
const identifica = document.getElementById("nome").value; 
if (identifica) {
    document.getElementById("Saudação").innerText = `Olá, ${identifica}!`;
}   
else {
    document.getElementById("Saudação").innerText = "Olá, visitante! Digite seu nome para uma saudação personalizada.";
}
};