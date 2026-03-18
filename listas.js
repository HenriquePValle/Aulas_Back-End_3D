//Conjunto de variáveis
//Arrays
const lista = [5, 19, 21, 512, 347, 432];
console.log(lista[3]);
lista.push(3);
console.log(lista);
console.log("Tamanho da Lista: " + lista.length);

const nomes = ["Ana", "Breno", "Paulo", "Amanda", "Gustavo", "Matheus",
    "Lucas", "Bruno", "Monaliza", "Davi", "Pedro", "André", "Marina"];
console.log(nomes.slice(3, 5));
for(let i = 0; i < nomes.length; i++){
    nomes[i] = nomes[i].toUpperCase();
}

console.log(nomes);
