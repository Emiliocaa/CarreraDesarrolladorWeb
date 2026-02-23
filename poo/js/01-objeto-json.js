//una clase
var auto = {
    color:'rojo',
    modelo:'BMW',
    frenos:'De discco',
    velocidadMaxima:'250km',
    cambiaColor: function(nuevo_color){
        this.color = nuevo_color;
        console.log(this);
    }
};

auto.cambiaColor('azul');