let texto = "       Exemplo de String      ";
console.log(texto);
//Tamanho da String
console.log(texto.length);
//Converte para caixa alta (letras maiúsculas)
console.log(texto.toUpperCase());
//Converte para caixa baixa (letras minúsculas)
console.log(texto.toLowerCase());
//Corta parte da string
let texto2 = texto.slice(5, 12);
console.log(texto2);
//Exclui os espaços extras do início e do final da string
console.log(texto.trim());
//Divide a string em strings menores
let texto3 = "Texto exemplo para o trabalho com strings";
let texto_dividido = texto3.split(" ");
console.log(texto_dividido);
console.log(texto_dividido[1]);

let nome = "";