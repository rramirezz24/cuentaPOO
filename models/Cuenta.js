class Cuenta{
    #nroCuenta
    #titular
    #saldo
    #fechaApertura
    #estado

    constructor(nroCuenta, titular, saldo, fechaApertura, estado){
        this.#nroCuenta = nroCuenta;
        this.#titular = titular;
        this.#saldo = saldo;
        this.#fechaApertura = fechaApertura;
        this.#estado = estado;
    }

    get nroCuenta(){
        return this.#nroCuenta;
    }
    set nroCuenta(nroCuenta){
        this.#nroCuenta = nroCuenta;
    }
    get titular(){
        return this.#titular;
    }
    set titular(titular){
        this.#titular = titular;
    }
    get saldo(){
        return this.#saldo;
    }
    set saldo(saldo){
        this.#saldo = saldo;
    }
    get fechaApertura(){
        return this.#fechaApertura;
    }   
    set fechaApertura(fechaApertura){
        this.#fechaApertura = fechaApertura;
    }
    get estado(){
        return this.#estado;
    }   
    set estado(estado){
        this.#estado = estado;
    }

    //metodos de la clase Cuenta
    depositar(monto) {
        this.#saldo += monto;
    }
    retirar(monto) {
        if (monto > this.#saldo) {
            throw new Error("Saldo insuficiente");
        }
        this.#saldo -= monto;
    }
    consultarSaldo() {
        return this.#saldo;
    }
    transferir(monto, cuentaDestino) {
        if (monto > this.#saldo) {
            throw new Error("Saldo insuficiente");
        }
        this.#saldo -= monto;
        cuentaDestino.depositar(monto);
        console.log('Transferencia realizada con exito');
    }
    generarEstadoCuenta() {
        return `Cuenta: ${this.#nroCuenta}\nTitular: ${this.#titular}\nSaldo: ${this.#saldo}\nFecha de Apertura: ${this.#fechaApertura}\nEstado: ${this.#estado}`;
    }
    //metodo para cerrar la cuenta
    cerrarCuenta() {
        this.#estado = 'Cerrada';
        console.log('Cuenta cerrada con exito');
    }
    //metodo para abrir la cuenta
    abrirCuenta() {
        this.#estado = 'Abierta';
        console.log('Cuenta abierta con exito');
    }

}
