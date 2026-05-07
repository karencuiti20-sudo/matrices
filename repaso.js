/*let numeros = [[2] [3]];
numeros [0] [0] = 100;
numeros [0] [1] = 90;
numeros [0] [2] = 123;
numeros [1] [0] = 87;    
numeros [1] [1] = 10;
numeros [1] [2] = 5; */        


let matriz= [
    [100, 90, 123],
    [87, 10, 5]
];

for (let fila =0; fila < matriz.length; fila++) {
    for (let columna =0; columna < matriz[fila].length; columna++){
        console.log(`Elemento [${fila}][${columna}]: ${matriz[fila][columna]}`);
    }
}