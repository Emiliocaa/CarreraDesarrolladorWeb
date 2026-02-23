//ejercicio q dado un numero me lo vaya mostrando de a 8
//por ejemplo de 48 ..40..32 hasta 0

function dea8(numero){
    console.log('del'+numero+'al','0')
    while(numero > 0){
        console.log('n*'+numero);
        numero -=8;//cada vuelta le resta 8

    }
    if(numero <=0){
        console.log('n*0')
    }

    console.log('---FIN---');
}

dea8(100);