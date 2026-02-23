//dado un array dividirlo en tantos subarray
//como sea necesario basandonos en un numero q indique su tamaño

[1,2,3,4,5] //dividir en arrays de dos elementos al  menos

[[1,2],[3,4],[5]] //de 2 elementos

function dividirArray(arrayInicial, numero){

    let arrayFinal = [];
    while (arrayInicial.length > 0){
        arrayFinal.push(arrayInicial.splice(0,numero));//para que me borre de posicion 0 a tal cantidad. push()ingresa elemento al arrayFinal, splice busca determinados elementos del arrayInicial y los envia con push al arrayFinal y por tanto desaparecen del arrayInicial. cada vez que actua el splice genera subarrays dentro del arrayFinal
    }
    return arrayFinal;
}
console.log(dividirArray([1,2,3,4,5,6], 3));