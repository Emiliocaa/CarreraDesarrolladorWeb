'use strict'

/*caso 1 */
var year = 2024;

while(year<=2051){
    console.log('estamos en el año:'+year)
    year++;
}

/*caso 2 */

while(year!=1991){
    console.log('estamos en el año:'+year)
    year--;
    if(year == 2000){
        break;
    }
}

/*caso 3 do while, este caso siempre itera una vez, no en el caso 2 */

var years=20;

do{
console.log('mientras sea menor a 25')
years++

}while(years < 25);

