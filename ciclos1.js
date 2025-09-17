/*1. Algoritmo para imprimir números del 1 al 10*/

{
for(let i = 1; i <= 10; i++) {
    console.log(i);
}
}

//2. Algoritmo para sumar los primeros 10 números

{
suma = 0;

for(let i = 1; i <= 10; i++) {
    suma = suma +i;
}

console.log('La suma de los diez primeros numeros es:' +suma)
}

//3. Algoritmo para generar la tabla de un numero dado por argumento en una función

{
function tablaDeMultiplicar(numero) {

    for(let i = 1; i <= 10; i++) {
        console.log(numero + ' X '+ i + ' = ' +(numero * i));
    }
}
tablaDeMultiplicar(8)
}


//4. Algoritmo para contar ocurrencias de 'a' en un texto

{
let myText = 'La programacion es maravillosa';
let contador = 0;

for(let i = 0; i < myText.length; i++) {
    if (myText[i].toLowerCase() === 'a') {
        contador++;
    }
    
}
console.log('El texto tiene '+ contador + ' letras "a".')
}


//5. Algoritmo para calcular el factorial de un número

{
let numero = 6;
let factorial = 1;

for(let i = 1; i <= numero; i++) {
    factorial *= i;
}
console.log('El factorial de '+ numero + ' Es: '+ factorial);
}

//6. Escribe una función que reciba un array de números y devuelva un nuevo array que contenga solo los números pares.

{
let losNumeros = [10,15,20,25,30,35,40,45,55,60,65,70,75,80];
let losNumerosPares = [];

for(let i = 0; i < losNumeros.length; i++) {
    if (losNumeros[i] % 2 === 0) {
        losNumerosPares.push(losNumeros[i]);
    }
}
console.log('Números pares:', losNumerosPares);
}

//7. Implementa una función que calcule la suma de los cuadrados de los primeros N números naturales.

{
function sumaCuadrados(N) {
    let suma = 0;

    for (let i = 1; i <= N; i++) {
        suma += Math.pow(i, 2);
    }

    return suma;
}
console.log('La suma de los primeros numeros naturales es: '+sumaCuadrados(5));
}

//8. Escribe una función que calcule la potencia de un número (base^exponente) utilizando un ciclo for, sin usar el operador de potencia **.

{
function calcularPotencia(base, exponente) {
    let resultado = 1;
    for (let i = 0; i < exponente; i++) {
        resultado *= base;
    }
    return resultado;
}

console.log(calcularPotencia(2, 5));
}

//9. Desarrolla una función que genere y devuelva los primeros N términos de la serie de Fibonacci.

{
let a = 0
let b = 1
let c = 0

console.log('La serie Fibonacci seria asi: ')

for(let i = 2; i < 9; i++) {
   c = a + b;
   a = b;
   b = c;

   
   console.log(c)

}
}

//10. Desarrolla una función que genere el total de las tablas de multiplicar dado un numero entero.

{
function tablaDeMultiplicar(numero) {

    console.log('Tabla De Multiplicar del numero: '+numero)
    for(let i = 0; i <= 10; i++) {
        console.log(numero + ' x ' + i + ' = ' + (numero * i));
    }
}
tablaDeMultiplicar(8);
}