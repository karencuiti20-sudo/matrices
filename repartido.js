let fila=[];
let columna =[];
//parte 1 
//a- declaracion vacia
console.log("1) Carga y recorrido de una matriz");
let matriz1=[];

//b- asignar valores manualmente 
matriz1 = [
    [5, 10,15],
    [20, 25,30]
]

//c- recorrerla con dos ciclos for 
for (let fila = 0; fila < matriz1.length; fila++) {
    
    for (let columna = 0; columna < matriz1[fila].length; columna++) {

//d- Mostrar cada elemento junto con su posición
        console.log(`Elemento [${fila}][${columna}] = ${matriz1[fila][columna]}`);
        
    }
}
console.log("2) Matriz de notas de estudiantes");
//parte 2 
//mostrar todos las notas
let notas =[
    [8, 7, 9],
    [6,10, 8],
    [9, 9, 10]
];
 
////mostrar todos las notas
for (let fila =0; fila < notas.length; fila++) {
    for (columna = 0; columna < notas[fila].length; columna++){
       console.log(`Elemento [${fila}][${columna}] = ${notas[fila][columna]}`);
    }
}

//calcular el promedio de cadaa notas

for (let fila =0; fila < notas.length; fila++) {
    let suma =0;
    for (columna = 0; columna < notas[fila].length; columna++){
        suma = suma + notas [fila][columna];
      
    }
    let promedio = suma /notas[fila].length;
    console.log(`Promedio del Estudiante ${fila + 1} = ${promedio}`);
}

// indicar cuál es la nota mayor de toda la matriz
let mayor = notas [0] [0];

for (let fila =0; fila < notas.length; fila++) {
    for (let columna = 0; columna < notas[fila].length; columna++) {
        if (notas[fila][columna] > mayor) {
            mayor = notas[fila][columna];
        }
    }
}
console.log("La nota mayor es", mayor);

//parte 3 
console.log( "3) Suma por fila y columna");

let matriz2 = [ 
[2, 4, 6], 
[1, 3, 5], 
[7, 8, 9] 
]; 

//a- calcular la suma de cada fila 
for (let fila = 0; fila < matriz2.length; fila++) {
    let sumaFila = 0;

    for (let columna = 0; columna < matriz2[fila].length; columna++) {
        sumaFila = sumaFila + matriz2[fila][columna];
    }

    console.log(`Suma de la fila ${fila + 1} = ${sumaFila}`);
}
// B) Calcular la suma total de todos los elementos
let sumaTotal = 0;

for (let fila = 0; fila < matriz2.length; fila++) {
    for (let columna = 0; columna < matriz2[fila].length; columna++) {
        sumaTotal = sumaTotal + matriz2[fila][columna];
    }
}

console.log(`Suma total = ${sumaTotal}`);


// C) Calcular la suma de la primera columna
let sumaPrimeraColumna = 0;

for (let fila = 0; fila < matriz2.length; fila++) {
    sumaPrimeraColumna = sumaPrimeraColumna + matriz2[fila][0];
}

console.log(`Suma de la primera columna = ${sumaPrimeraColumna}`);

console.log("4) Tablero numérico");

let tablero = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];


//a- Mostrar todos los valores
for (let fila = 0; fila < tablero.length; fila++) {
    for (let columna = 0; columna < tablero[fila].length; columna++) {
        console.log(`Elemento [${fila}][${columna}] = ${tablero[fila][columna]}`);
    }
}


//b- Calcular la suma de las diagonales

// Diagonal principal: 1 + 5 + 9
let diagonalPrincipal = 0;

for (let fila = 0; fila < tablero.length; fila++) {
    diagonalPrincipal = diagonalPrincipal + tablero[fila][fila];
}

console.log(`Suma diagonal principal = ${diagonalPrincipal}`);


// Diagonal secundaria: 3 + 5 + 7
let diagonalSecundaria = 0;

for (let fila = 0; fila < tablero.length; fila++) {
    diagonalSecundaria = diagonalSecundaria + tablero[fila][2 - fila];
}

console.log(`Suma diagonal secundaria = ${diagonalSecundaria}`);


//c- Mostrar cuántas filas y columnas tiene la matriz

let filas = tablero.length;
let columnas = tablero[0].length;

console.log(`Cantidad de filas = ${filas}`);
console.log(`Cantidad de columnas = ${columnas}`);