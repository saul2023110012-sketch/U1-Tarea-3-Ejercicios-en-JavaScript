//===EJERCIO 7===
function contarRango(inicio, fin) {
    if (inicio >= fin) return 0;
    let contador = 0;
    for (let i = inicio + 1; i < fin; i++) {
        contador++;
    }
    return contador;
}

console.log(contarRango(1, 9));
console.log(contarRango(1334, 1274));
console.log(contarRango(5, 6));


//===EJERCIO 8===
function sumarRango(inicio, fin) {
    if (inicio === fin) return 0;
    let suma = 0;
    for (let i = inicio; i <= fin; i++) {
        suma += i;
    }
    return suma;
}

console.log(sumarRango(0, 10));
console.log(sumarRango(12, 13));
console.log(sumarRango(5, 5));


//===EJERCIO 9===
function numeroDeAes(str) {
    let contador = 0;
    for (let letra of str) {
        if(letra === "a") contador++;
    }
    return contador;
}

console.log(numeroDeAes("hola mundo"));
console.log(numeroDeAes("abracadabra"));
console.log(numeroDeAes(""));


//===EJERCIO 10===
function numeroDeCaracteres(str, char) {
    let contador = 0;
    for (let letra of str) {
        if(letra === char) contador++;
    }
    return contador;
}

console.log(numeroDeCaracteres("hola mundo", "o"));
console.log(numeroDeCaracteres("MMMM", "m"));
console.log(numeroDeCaracteres("eeee", "e"));


//===EJERCIO 11===
function sumarArreglo(arr) {
    let suma = 0;
    for (let num of arr) {
        suma += num;
    }
    return suma;
}

console.log(sumarArreglo([3, 2, 1]));
console.log(sumarArreglo([10, 20, 30, 40, 50, 60, 70, 80, 90, 100]));
console.log(sumarArreglo([]));


//===EJERCIO 12===
function multiplicarArreglo(arr) {
    let total = 1;
    for (let num of arr) {
        total *= num;
    }
    return total;
}

console.log(multiplicarArreglo([4, 1, 2, 3]));
console.log(multiplicarArreglo([10, 20, 30, 40, 50, 60, 70, 80, 90, 100]));
console.log(multiplicarArreglo([]));    


//===EJERCIO 13===
function removerCeros(arr) {
    return arr.filter(num => num !== 0);
}

console.log(removerCeros([0, 1, 2, 3, 0, 4, 5, 0]));
console.log(removerCeros([0, 0, 0, 0, 0]));
console.log(removerCeros([1, 2, 3, 4, 5]));


//===EJERCIO 14===
function sumarArreglo(arr, inicio, fin) {
    let suma = 0;
    for (let i = inicio; i <= fin && i < arr.length; i++) {
        suma += arr[i];
    }
    return suma;
}

console.log(sumarArreglo([1, 2, 3, 4, 5], 1, 2));
console.log(sumarArreglo([10, 20, 30, 40, 50], 3, 6));
console.log(sumarArreglo([5, 10, 15, 20, 25], 0, 0));


//===EJERCIO 15===
function transcribir(adn) {
    let rna = "";
    for (let base of adn) {
        if (base === "G") rna += "C";
        else if (base === "C") rna += "G";
        else if (base === "T") rna += "A";
        else if (base === "A") rna += "U";
    }
    return rna;
}

console.log(transcribir("ACGTAGCTAGCTAGCTAGC"));
console.log(transcribir("TTTTTTTTTTTTTTTTTTT"));


//===EJERCIO 16===
function capitalzar1(str) {
    if (str === "") return "";
    return str[0].toUpperCase() + str.slice(1);
}

console.log(capitalzar1("hola mundo"));
console.log(capitalzar1("pedro"));
console.log(capitalzar1(""));


//===EJERCIO 17===
function capitalizar(str) {
    return str
    .split(" ")
    .map(p => p ? p[0].toUpperCase() + p.slice(1) : "")
    .join(" ");
}

console.log(capitalizar("hola mundo"));
console.log(capitalizar("pedro perez"));
console.log(capitalizar(""));


//===EJERCIO 18===
function max(arr) {
    let mayor = arr[0];
    for (let num of arr) {
        if (num > mayor) mayor = num;
    }
    return mayor;
}

console.log(max([3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]));
console.log(max([-10, -20, -3, -4]));
console.log(max([42]));


//===EJERCIO 19===
function min(arr) {
    let menor = arr[0];
    for (let num of arr) {
        if (num < menor) menor = num;
    }
    return menor;
}

console.log(min([3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]));
console.log(min([-10, -20, -3, -4]));
console.log(min([42]));


//===EJERCIO 20===
function password(str) {
    return str
    .toLowerCase()
    .replaceAll(" ","")
    .replaceAll("a","4")
    .replaceAll("e","3")
    .replaceAll("i","1")
    .replaceAll("o","0");
}

console.log(password("hola"));
console.log(password("contraseña"));
console.log(password(""));


//===EJERCIO 21===
function pares(arr) {
    return arr.filter(num => num % 2 === 0);
}

console.log(pares([1, 2, 3, 4, 5, 6]));
console.log(pares([10, 15, 20, 25]));
console.log(pares([]));


//===EJERCIO 22===
function posiciones(arr) {
    let resultado = [];
    arr.forEach((num, i) => {
        if (num % 2 === 0) resultado.push(i);        
    });
    return resultado;
}

console.log(posiciones([1, 2, 3, 4, 5, 6]));
console.log(posiciones([]));


//===EJERCIO 23===
function duplicar(arr) {
    return arr.map(num => num * 2);
}

console.log(duplicar([1, 2, 3]));
console.log(duplicar([10, 20, 30]));
console.log(duplicar([]));


//===EJERCIO 24===
function empiezanConA(arr) {
    return arr.filter(p => p && p[0].toLowerCase() === "a");   
}        

console.log(empiezanConA(["ana", "pedro", "alicia", "juan"]));
console.log(empiezanConA(["maria", "carlos", "andres", "laura"]));
console.log(empiezanConA([]));


//===EJERCIO 25===
function terminanConS(arr) {
    return arr.filter(p => p.toLowerCase().endsWith("s"));   
}

console.log(terminanConS(["ana", "roberto", "elias", "joan"]));
console.log(terminanConS(["mario", "karla", "andrea", "luis"]));
console.log(terminanConS([]));


//===EJERCIO 26===
function imprimirMatriz(matriz) {
    matriz.forEach(fila => fila.forEach(e => console.log(e)));
}

imprimirMatriz([[1, 2], [3, 4], [5, 6]]);


//===EJERCIO 27===
function numerosAPalabras(arr) {
    const palabras = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
    return arr.map(num => palabras[num] );
}

console.log(numerosAPalabras([1, 2, 3]));
console.log(numerosAPalabras([0, 4, 5, 6]));
console.log(numerosAPalabras([]));


//===EJERCIO 28===
function palabrasANumeros(arr) {
    const palabras = {
        cero: 0, uno: 1, dos: 2, tres: 3, cuatro: 4,
        cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9
    };
    return arr.map(p => palabras[p] ?? -1);
}

console.log(palabrasANumeros(["uno", "dos", "tres"]));
console.log(palabrasANumeros(["cero", "cuatro", "cinco", "seis"]));
console.log(palabrasANumeros([]));


//===EJERCIO 29===
function numAsteriscos(arr) {
    return arr.filter(e => e === "*").length;
}

console.log(numAsteriscos(["*", " ", "*", "*", " ", " ", "*"]));
console.log(numAsteriscos([" ", " ", " ", " ", " ", " ", " "]));
console.log(numAsteriscos(["*", "*", "*", "*", "*"]));
console.log(numAsteriscos([]));


//===EJERCIO 30===
function numAsteriscosMatriz(matriz) {
    let contador = 0;
    matriz.forEach(fila => 
        fila.forEach(e => {
          if (e === "*") contador++;
        })
   );
    return contador;
}

console.log(numAsteriscosMatriz([["*", " ", "*"], [" ", "*", " "], ["*", " ", "*"]]));


//===EJERCIO 31===
function distancia(str1, str2) {
    let contador = 0;
    let max = Math.max(str1.length, str2.length);
    for (let i = 0; i < Math.max(str1.length, str2.length); i++) {
        if (str1[i] !== str2[i]) contador++;
    }
    return contador;
}    

console.log(distancia("hola", "hola"));
console.log(distancia("hola", "holo"));
console.log(distancia("sol", "tol"));
console.log(distancia("carro", "carro"));