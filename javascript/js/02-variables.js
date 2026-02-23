/*el use strict sirve para que me tire error si no hago buenas practicas
por ejemplo si le quito var cuando defino la variable me señalaria el error
Las variables son contenedores donde guardamos numero o texto como base de información
*/
'use strict'
/*variables con var */
var pais = "Argentina";
var figura = "Messi";
var camiseta =10;
var pais_y_figura= pais+' '+figura;/* var1 +''+ var2 con esto damos espacios al concatenar variables*/
console.log(pais_y_figura);

/*variables con let */
let prueba = 'Hola';
console.log(prueba);

/*una vez definida la variable, la podemos invocar sin usar var o let 
la variable var puede cambiar su valor, y el valido sera el último*/

pais='Brasil';
console.log(pais);/* Resultado Brasil y no Argentina */
figura ='Ronaldo';
camiseta = 9;
console.log(pais+figura+camiseta);/*Resultado: BrasilRonaldo9 */
console.log(pais,figura,camiseta);/*las comas dan un espacio Resultado: Brasil Ronaldo 9 */
console.log(pais_y_figura);/*el Resultado es Argentina Messi, la razón es que la variable esta antes del cambio de pais y figura individualmente */
