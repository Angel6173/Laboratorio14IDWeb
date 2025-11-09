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
function ejercicio8() {
    let password = "";
    for (let i = 0; i < 6; i++) {
        password += Math.floor(Math.random() * 10);
    }
    alert("Contraseña generada: " + password);
}

function ejercicio9() {
    let x1 = parseFloat(prompt("Ingrese x1:"));
    let y1 = parseFloat(prompt("Ingrese y1:"));
    let x2 = parseFloat(prompt("Ingrese x2:"));
    let y2 = parseFloat(prompt("Ingrese y2:"));
    let distancia = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    let d1 = Math.sqrt(x1 ** 2 + y1 ** 2);
    let d2 = Math.sqrt(x2 ** 2 + y2 ** 2);
    alert(`Distancia entre puntos: ${distancia}\nSuma de distancias al origen: ${d1 + d2}`);
}

function ejercicio10() {
    let n = parseInt(prompt("¿Cuántas calificaciones ingresará?"));
    let calificaciones = [];
    for (let i = 0; i < n; i++) {
        calificaciones.push(parseFloat(prompt(`Calificación ${i + 1}:`)));
    }
    let max = Math.max(...calificaciones);
    let normalizadas = calificaciones.map(c => (c / max).toFixed(2));
    alert("Calificaciones normalizadas:\n" + normalizadas.join(", "));
}

function ejercicio11() {
    class Producto {
        #nombre;
        #precio;
        #stock;
        constructor(nombre, precio, stock) {
            this.#nombre = nombre;
            this.setPrecio(precio);
            this.setStock(stock);
        }
        setPrecio(valor) {
            if (valor > 0) this.#precio = valor;
            else alert("Precio inválido");
        }
        setStock(valor) {
            if (valor >= 0) this.#stock = valor;
            else alert("Stock inválido");
        }
        vender(cantidad) {
            if (cantidad <= this.#stock) this.#stock -= cantidad;
            else alert("No hay suficiente stock");
        }
        getInfo() {
            return `${this.#nombre} - Precio: $${this.#precio} - Stock: ${this.#stock}`;
        }
    }

    let nombre = prompt("Nombre del producto:");
    let precio = parseFloat(prompt("Precio:"));
    let stock = parseInt(prompt("Stock inicial:"));
    let p = new Producto(nombre, precio, stock);
    alert(p.getInfo());
    let cantidad = parseInt(prompt("Cantidad a vender:"));
    p.vender(cantidad);
    alert(p.getInfo());
}

function ejercicio12() {
    class Producto {
        #precio;
        constructor(precio) {
            this.precio = precio;
        }
        set precio(valor) {
            let num = Number(valor);
            if (num > 0) this.#precio = num;
            else alert("Precio inválido");
        }
        get precio() {
            return `$${this.#precio.toFixed(2)}`;
        }
    }

    let valor = prompt("Ingrese el precio (número o cadena):");
    let p = new Producto(valor);
    alert("Precio formateado: " + p.precio);
}

function ejercicio13() {
    class Figura {
        area() { return 0; }
        perimetro() { return 0; }
    }

    class Cuadrado extends Figura {
        constructor(lado) {
            super();
            this.lado = lado;
        }
        area() { return this.lado ** 2; }
        perimetro() { return 4 * this.lado; }
    }

    class Triangulo extends Figura {
        constructor(base, altura, lado1, lado2, lado3) {
            super();
            this.base = base;
            this.altura = altura;
            this.lado1 = lado1;
            this.lado2 = lado2;
            this.lado3 = lado3;
        }
        area() { return (this.base * this.altura) / 2; }
        perimetro() { return this.lado1 + this.lado2 + this.lado3; }
    }

    let tipo = prompt("¿Qué figura? (cuadrado/triangulo)").toLowerCase();
    if (tipo === "cuadrado") {
        let lado = parseFloat(prompt("Lado:"));
        let c = new Cuadrado(lado);
        alert(`Área: ${c.area()}\nPerímetro: ${c.perimetro()}`);
    } else if (tipo === "triangulo") {
        let base = parseFloat(prompt("Base:"));
        let altura = parseFloat(prompt("Altura:"));
        let l1 = parseFloat(prompt("Lado 1:"));
        let l2 = parseFloat(prompt("Lado 2:"));
        let l3 = parseFloat(prompt("Lado 3:"));
        let t = new Triangulo(base, altura, l1, l2, l3);
        alert(`Área: ${t.area()}\nPerímetro: ${t.perimetro()}`);
    }
}

function ejercicio14() {
    class Usuario {
        constructor(nombre, email) {
            this.nombre = nombre;
            this.email = email;
        }
        mostrarInfo() {
            return `Usuario: ${this.nombre} (${this.email})`;
        }
    }

    class Cliente extends Usuario {
        constructor(nombre, email, nivelFidelidad) {
            super(nombre, email);
            this.nivelFidelidad = nivelFidelidad;
        }
        mostrarInfo() {
            return `Cliente: ${this.nombre} - ${this.email}\nNivel de fidelidad: ${this.nivelFidelidad}`;
        }
    }

    class Administrador extends Usuario {
        constructor(nombre, email, permisos) {
            super(nombre, email);
            this.permisos = permisos;
        }
        mostrarInfo() {
            return `Administrador: ${this.nombre} - ${this.email}\nPermisos: ${this.permisos.join(", ")}`;
        }
    }

    let c1 = new Cliente("Ana", "ana@mail.com", 4);
    let a1 = new Administrador("Luis", "luis@mail.com", ["crear", "editar", "eliminar"]);
    alert(c1.mostrarInfo());
    alert(a1.mostrarInfo());

    window.Usuario = Usuario;
    window.Cliente = Cliente;
    window.Administrador = Administrador;
}

function ejercicio15() {
    if (!window.Cliente || !window.Administrador) {
        alert("Primero ejecuta ejercicio14()");
        return;
    }

    let usuarios = [
        new window.Cliente("María", "maria@mail.com", 3),
        new window.Administrador("Carlos", "carlos@mail.com", ["crear", "editar"]),
        new window.Cliente("Pedro", "pedro@mail.com", 5)
    ];

    let salida = "=== Información de usuarios ===\n\n";
    usuarios.forEach(u => salida += u.mostrarInfo() + "\n\n");
    alert(salida);
}

function ejercicio16() {
    class Empleado {
        constructor(nombre, sueldoBase) {
            this.nombre = nombre;
            this.sueldoBase = sueldoBase;
        }
    }

    class Programador extends Empleado {
        constructor(nombre, sueldoBase, lenguaje) {
            super(nombre, sueldoBase);
            this.lenguaje = lenguaje;
        }
        calcularSueldo() {
            return this.sueldoBase * 1.1;
        }
    }

    class ProgramadorSenior extends Programador {
        calcularSueldo() {
            return this.sueldoBase * 1.25;
        }
    }

    let tipo = prompt("¿Programador normal o senior?").toLowerCase();
    let nombre = prompt("Nombre:");
    let sueldo = parseFloat(prompt("Sueldo base:"));
    let lenguaje = prompt("Lenguaje:");
    let p;
    if (tipo === "senior") p = new ProgramadorSenior(nombre, sueldo, lenguaje);
    else p = new Programador(nombre, sueldo, lenguaje);
    alert(`Sueldo total de ${p.nombre}: $${p.calcularSueldo()}`);
}
function ejercicio17() {
    class Cuenta {
        #saldo;
        constructor(saldoInicial = 0) {
            this.#saldo = saldoInicial;
        }
        depositar(monto) {
            if (monto > 0) this.#saldo += monto;
            else alert("Monto inválido");
        }
        retirar(monto) {
            if (monto > 0 && monto <= this.#saldo) {
                this.#saldo -= monto;
                return true;
            } else {
                alert("Fondos insuficientes");
                return false;
            }
        }
        obtenerSaldo() {
            return this.#saldo;
        }
        transferir(destino, monto) {
            if (this.retirar(monto)) destino.depositar(monto);
        }
    }

    class CuentaAhorro extends Cuenta {
        retirar(monto) {
            if (monto > 0 && monto <= this.obtenerSaldo()) {
                return super.retirar(monto);
            } else {
                alert("No puedes retirar más de tu saldo en cuenta ahorro");
                return false;
            }
        }
    }

    class CuentaCorriente extends Cuenta {
        constructor(saldoInicial = 0, limite = 100) {
            super(saldoInicial);
            this.limite = limite;
        }
        retirar(monto) {
            if (monto > 0 && monto <= this.obtenerSaldo() + this.limite) {
                let saldoActual = this.obtenerSaldo();
                this.depositar(-monto);
                return true;
            } else {
                alert("Límite de sobregiro superado");
                return false;
            }
        }
    }

    let ahorro = new CuentaAhorro(parseFloat(prompt("Saldo inicial de cuenta ahorro:")));
    let corriente = new CuentaCorriente(parseFloat(prompt("Saldo inicial de cuenta corriente:")), 100);

    let monto = parseFloat(prompt("Monto a transferir desde ahorro a corriente:"));
    ahorro.transferir(corriente, monto);

    alert(`Saldo final:\nCuenta Ahorro: $${ahorro.obtenerSaldo()}\nCuenta Corriente: $${corriente.obtenerSaldo()}`);
}

function ejercicio18() {
    class Producto {
        constructor(nombre, precio) {
            this.nombre = nombre;
            this.precio = precio;
        }
    }

    class Carrito {
        constructor() {
            this.productos = [];
        }
        agregarProducto(p) {
            this.productos.push(p);
        }
        calcularTotal() {
            return this.productos.reduce((acc, p) => acc + p.precio, 0);
        }
        mostrarResumen() {
            let resumen = "Carrito:\n";
            this.productos.forEach(p => resumen += `${p.nombre} - $${p.precio}\n`);
            resumen += `Total: $${this.calcularTotal()}`;
            alert(resumen);
        }
    }

    let c = new Carrito();
    let n = parseInt(prompt("¿Cuántos productos agregará?"));
    for (let i = 0; i < n; i++) {
        let nombre = prompt("Nombre del producto:");
        let precio = parseFloat(prompt("Precio:"));
        c.agregarProducto(new Producto(nombre, precio));
    }
    c.mostrarResumen();
}

function ejercicio19() {
    class Notificacion {
        enviar() {}
    }

    class Email extends Notificacion {
        enviar() {
            alert("Enviando notificación por Email");
        }
    }

    class SMS extends Notificacion {
        enviar() {
            alert("Enviando notificación por SMS");
        }
    }

    class Push extends Notificacion {
        enviar() {
            alert("Enviando notificación Push");
        }
    }

    let notificaciones = [];
    let n = parseInt(prompt("¿Cuántas notificaciones deseas crear?"));
    for (let i = 0; i < n; i++) {
        let tipo = prompt(`Tipo de notificación #${i + 1} (email/sms/push):`).toLowerCase();
        if (tipo === "email") notificaciones.push(new Email());
        else if (tipo === "sms") notificaciones.push(new SMS());
        else if (tipo === "push") notificaciones.push(new Push());
        else alert("Tipo inválido, se omitirá.");
    }

    alert("Procesando notificaciones...");
    notificaciones.forEach(n => n.enviar());
}
