//PALINDROMOS, inviertte una palabra y la compara con la misma sin invertir

var palabra='anana';

function palindromo(palabra){

    let invertido = palabra.split('').reverse().join();
    console.log(invertido)

    if(invertido === palabra){
        return true;

    }else{
        return false;
    }
}

console.log('la palabra'+palabra+'es un palindromo',palindromo(palabra));