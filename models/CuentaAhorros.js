class CuentaAhorros extends Cuenta {
    #tasaInteres;
    #limiteRetiros;
    #saldoMinimo;
    #estadoCuentaAhorros;
    constructor(nroCuenta, titular, saldo, fechaApertura, estado, tasaInteres, limiteRetiros, saldoMinimo) {
        super(nroCuenta, titular, saldo, fechaApertura, estado);
        this.#tasaInteres = tasaInteres;
        this.#limiteRetiros = limiteRetiros;
        this.#saldoMinimo = saldoMinimo;   
        this.#estadoCuentaAhorros; 
    }

    get tasaInteres() { 
        return this.#tasaInteres;
    }
    set tasaInteres(tasaInteres) {
        this.#tasaInteres = tasaInteres;
    }
    get limiteRetiros() {
        return this.#limiteRetiros;
    }
    set limiteRetiros(limiteRetiros) {  
        this.#limiteRetiros = limiteRetiros;
    }
    get saldoMinimo() {
        return this.#saldoMinimo;
    }
    set saldoMinimo(saldoMinimo) {
        this.#saldoMinimo = saldoMinimo;
    }
    get estadoCuentaAhorros() {
        return this.#estadoCuentaAhorros;
    }
    set estadoCuentaAhorros(estadoCuentaAhorros) {
        this.#estadoCuentaAhorros = estadoCuentaAhorros;
    }  


    //metodos de la clase CuentaAhorros

    realiarCompra(monto) {
        if (monto > this.consultarSaldo() - this.#saldoMinimo) {
            throw new Error("Saldo insuficiente para realizar la compra");
        }
        this.saldo -= monto;
    }
    pagarDeuda(monto) {
        if (monto > this.consultarSaldo() - this.#saldoMinimo) {
            throw new Error("Saldo insuficiente para pagar la deuda");
        }
        this.saldo -= monto;
    }
    consultarCupoDisponible() {
        return this.consultarSaldo() - this.#saldoMinimo;
    }
    calcularIntereses() {
        const intereses = this.consultarSaldo() * this.#tasaInteres;
        this.saldo += intereses;
    }
    generarEstadoCuenta() {
        return `Estado de Cuenta - Número: ${this.nroCuenta}, Titular: ${this.titular}, Saldo: ${this.consultarSaldo()}, Fecha Apertura: ${this.fechaApertura}, Estado: ${this.estado}`;    
    }
    bloquearCuenta() {
        this.estadoCuentaAhorros = "Bloqueada";
    }
    desbloquearCuenta() {
        this.estado = "Activa";
    }
}