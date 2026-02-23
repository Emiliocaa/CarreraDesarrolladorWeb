'use strict'

//OPERADORES LOGICOS =

//a==b /*Es igual a */
//a ===b /*Es estrictamente igual */

//a != b /*Es distinto */
// a ! == b /*Es estrictamente distinto */

//<,<=,>,>= /*Menor, menor o igual, mayor, mayor o igual */

// a <= b

// a && b /*Operador and (y) */

//a || b /*Operador or (o) */

/* !a Operador not (no*/

//CONDICIONAL IF

if (condition) {}

var edad=15;
var nombre= 'Adrian';
var year = 2024;

/*Ejemplo 1 */

if (edad == 12) {
    console.log('si la edad es igual a 11');
}else if(edad ==11){
    console.log('si la edad es igual a 11');
}else if(edad ==13){
    console.log('si la edad es igual a 13')      
}else{
    console.log('no es ni 11, ni 12, ni 13')
}

/*Ejemplo 2 */
var edad=11;
var nombre= 'Adrian';
var year = 2024;

if(edad>=18){
    console.log(nombre+'es mayor de edad');
} else{
    console.log(nombre+'es menor de edad');
}

/*Ejemplo 3  && yy, entre una edad y otra */

if(edad>=18 && edad <=54){
    console.log(nombre+'es mayor de edad')
} else if(edad>=55){
    console.log(nombre+'es viejo')
}else{
    console.log(nombre+'eres mayor')
}

/*Ejemplo 4 || o se cumple una cosa o otra */

if(year ==1981 || (year>=1981 && year <= 1993)){
    console.log('generacion millennia')
}else{
    console.log('no perteneces a generación millennial')
}
