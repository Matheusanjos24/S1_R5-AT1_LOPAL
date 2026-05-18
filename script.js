let numero = prompt("Digite o número da tabuada que você deseja:");
numero = parseInt(numero);
let resultadoFinal = "";

for (let i = 0;  i <= 10; i++){
let resultado = numero * i;

resultadoFinal = resultadoFinal + `${numero} * ${i} = ${resultado}\n`;


}
    alert(resultadoFinal);