var numero =67;

function invertir(numero){

    //toString convertimos a string , split('')convertimos en un array, reverse()invertimos el orden y join('') lo vuelve a transformar en un string y quita las comillas
    var invert = parseInt(numero.toString().split('').reverse().join(''));
    return console.log(invert);
}

invertir(numero);

var numero =-67;

function invertir(numero){

    //toString convertimos a string , split('')convertimos en un array, reverse()invertimos el orden y join('') lo vuelve a transformar en un string y quita las comillas, con sign() hacemos que  respete los signos negativos o positivos.
    var invert = parseInt(numero.toString().split('').reverse().join(''))*Math.sign(numero);
    return console.log(invert);
}

invertir(numero);