/* Ejercicio 1: Suma del 1 al 100
Escribe un programa en JavaScript que calcule la suma de todos los números enteros del 1 al 100. El resultado debe imprimirse en la consola. */

let suma = 0;

for (let i = 1; i <= 100; i++) {
    suma += i;
}

// console.log(`La suma del 1 al 100 es: ${suma}`)


/* Ejercicio 2: Números pares del 1 al 50
Escribe un programa que imprima en consola todos los números pares comprendidos entre 1 y 50 (inclusive). Recuerda que un número es par si el resto de dividirlo por 2 es 0. */

for ( let i = 1; i <= 50; i++) {

  if (i%2 ===0) {
    //  console.log(i)
  }

 }


/* Ejercicio 3: Tabla de multiplicar
Pide al usuario un número mediante prompt(). Luego, imprime su tabla de multiplicar del 1 al 10. Ejemplo de salida si el usuario ingresa 5:

5 x 1 = 5  
5 x 2 = 10  
...  
5 x 10 = 50 */
// let numero = Number(prompt("Escribe un número"))

for (let i = 1; i <= 10; i++) {
//  console.log( `${numero} x ${i} = ${numero * i}`)

}

/* Ejercicio 4: Cuenta regresiva
Escribe un programa que imprima una cuenta regresiva desde 10 hasta 1. Cada número debe mostrarse en una línea diferente en la consola. */
for ( let i = 10; i>= 1; i--) {
  console.log(i)
}
