//dado una cadena de texto devolver caracter mas usado

function masUsado(params){

    var mapeo = {};
    var cont=0;
    var letra_mas_repetida;

    var customizar = params.toLowerCase().replace(/[!,.-]/gi,'');
    //'adrian hace ejercicios  pruebas tecnicas  logicas con js'

    var arraydeletras = customizar.split('');//lo convierte en un array letra a letra ['a', 'd', 'r', 'i', 'a', 'n', ' ', 'h', 'a', 'c', 'e', ' ', 'e', 'j', 'e', 'r', 'c', 'i', 'c', 'i', 'o', 's', ' ', ' ', 'p', 'r', 'u', 'e', 'b', 'a', 's', ' ', 't', 'e', 'c', 'n', 'i', 'c', 'a', 's', ' ', ' ', 'l', 'o', 'g', 'i', 'c', 'a', 's', ' ', 'c', 'o', 'n', ' ', 'j', 's']

    for (const letra of arraydeletras){ /*bucle de elementos {
  'a': 6, 'd': 1, 'r': 2, 'i': 4, 'n': 2, ' ': 12, 'h': 1, 'c': 4, 'e': 6, 'j': 2, 'o': 2, 's': 5, 'p': 1, 'u': 1, 'b': 1, 't': 2, 'l': 1, 'g': */


        if(letra !=''){
            if(mapeo[letra]){
                mapeo[letra]++;
            }else{
                mapeo[letra]=1;
            }
        }
    }

    for (const letra in mapeo){//un for in indica el valor de la letra no la letra en si  mismo
        if(mapeo[letra] > cont){
            cont =mapeo[letra];//le agregamos el valor numerico que  tiene
            letra_mas_repetida= letra;
        }
    }
    return letra_mas_repetida;
}


console.log('la que mas se repite es la letra'+masUsado('adrian hace ejercicios , pruebas tecnicas , logicas con js'));