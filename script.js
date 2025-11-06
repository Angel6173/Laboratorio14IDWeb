function ejercicio3(){
    let numero=parseFloat(prompt("Ingresa un número decimal: "));
    let redondeoHaciaAbajo=Math.floor(numero);
    let redondeoHaciaArriba=Math.ceil(numero);
    let redondeoNormal=Math.round(numero);
    alert(`Redondeo hacia abajo: ${redondeoHaciaAbajo}
Redondeo hacia arriba: ${redondeoHaciaArriba}
Redondeo normal: ${redondeoNormal}`);
}
function ejercicio4(){
    function numeroAleatorio(min,max){
        let rango=max-min;
        let numero=Math.round(Math.random()*rango+min);
        return numero ;
    }
    let min=parseInt(prompt("Ingresa el valor minimo: "));
    let max=parseInt(prompt("Ingrese el valor maximo: "));
    alert(`El numero aleatorio entre ${min} y ${max} es ${numeroAleatorio(min,max)}`);
}
function ejercicio5(){
    function numeroAleatorio(min,max){
        let rango=max-min;
        let numero=Math.round(Math.random()*rango+min);
        return numero ;
    }
    alert(`La suma de los dados es ${numeroAleatorio(1,6)+numeroAleatorio(1,6)}`);
}
function ejercicio6(){
    let numero=parseInt(prompt("Ingrese un numero entero"));
    alert(`Cuadrado: ${Math.pow(numero,2)}
Cubo: ${Math.pow(numero,3)}
Raiz: ${Math.sqrt(numero)}`);
}
function ejercicio7() {
    function gradosARadianes(angulo) {
        let radianes = angulo * Math.PI / 180;
        let sin = Math.sin(radianes);
        let cos = Math.cos(radianes);
        return { sin, cos }; 
    }
    let angulo = parseInt(prompt("Ingrese un ángulo:"));
    let resultado = gradosARadianes(angulo);
    alert(`sin: ${resultado.sin}\ncos: ${resultado.cos}`);
}
