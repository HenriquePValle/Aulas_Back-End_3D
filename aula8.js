// console.log("Conversor de Temperatura");
// let tempF;
// let tempC;
// tempF = 74;
// tempC = ((tempF - 32) / 9) * 5;
// console.log(tempC + "°C");


let valorA = 3;
let valorB = 21;
let valorC = 8;

if(verificaMaior(valorA, valorB) < 0){
    if(verificaMaior(valorB, valorC) < 0){
        console.log(valorA+" < "+valorB+" < "+valorC);
    } else {
        if(verificaMaior(valorA, valorC) < 0){
            console.log(valorA+" < "+valorC+" < "+valorB);
        } else{
            console.log(valorC+" < "+valorA+" < "+valorB);
        }
    }
} else {
    if(verificaMaior(valorA, valorC) < 0){
        console.log(valorB+" < "+valorA+" < "+valorC);
    } else {
        if(verificaMaior(valorB, valorC) < 0){
            console.log(valorB+" < "+valorC+" < "+valorA);
        } else{
            console.log(valorC+" < "+valorB+" < "+valorA);
        }
    }
}

// if(valorA > valorB){
//     if(valorA > valorC){
//         if(valorB > valorC){
//             console.log(`${valorA} > ${valorB} > ${valorC}`);
//         } else {
//             if(valorC > valorB) console.log(`${valorA} > ${valorC} > ${valorB}`);
//             else console.log(`${valorA} > ${valorC} = ${valorB}`);
//         }
//     } else {
//         if(valorC > valorA) console.log(`${valorC} > ${valorA} > ${valorB}`);
//         else console.log(`${valorA} = ${valorC} > ${valorB}`);
//     }
// } else {
// }

function verificaMaior(valor1, valor2){
    if(valor1 > valor2) return 1;
    if(valor2 > valor1) return -1;
    return 0;
}