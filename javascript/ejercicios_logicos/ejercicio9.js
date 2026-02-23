//sacar de dos arrays elementos comunes

var vector1 = ['Adrian', 'Goku', 'Jenifer', 'Messi', 'Luna'];
var vector2 = ['Adrian', 'Vegeta', 'Ronaldo', 'Jenifer', 'GOku'];

var array = [];

//Forma 1 de hacerlo
function mostrar(vecto1, vector2){

    for (let i=0; i<vector1.length;i++){

        for (let j=0; j<vector2.lenght;j++){

            if(vector1[i] === vector2[j]){
                array[i] = vector1[i];
            }
        }
    }

    array.forEach(element =>{
        console.log(element);
    });
}
mostrar(vector1,vector2);

//Forma 2 de hacerlo

function elementosComunes (vector1, vector2){

    const filtrado = vector1.filter(element => {//filter me genera un nuevo array colocando los elementos q
        return vector2.includes(element); //includes busca y me devuelve un booleano
    });
    return filtrado;
}

console.log(elementosComunes(vector1, vecctor2));