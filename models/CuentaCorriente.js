class CuentaCorriente extends Cuenta {
    #sobregiroPermitido
    #cuotaMantenimiento
    #chequera

    constructor(nroCuenta, titular, saldo, fechaApertura, estado, sobregiroPermitido, cuotaMantenimiento, chequera) {
        super(nroCuenta, titular, saldo, fechaApertura, estado);
        this.#sobregiroPermitido = sobregiroPermitido;
        this.#cuotaMantenimiento = cuotaMantenimiento;
        this.#chequera = chequera;
    }

    get sobregiroPermitido() {
        return this.#sobregiroPermitido;
    }   
    set sobregiroPermitido(sobregiroPermitido) {
        this.#sobregiroPermitido = sobregiroPermitido;
    }
    get cuotaMantenimiento() {
        return this.#cuotaMantenimiento;
    }   
    set cuotaMantenimiento(cuotaMantenimiento) {   
        this.#cuotaMantenimiento = cuotaMantenimiento;
    }
    get chequera() {
        return this.#chequera;
    }
    set chequera(chequera) {
        this.#chequera = chequera;
    }

    //metodos de la clase CuentaCorriente

    usarSobregiro(monto) {
        if (monto > this.consultarSaldo() + this.#sobregiroPermitido) {
            throw new Error("Sobregiro excedido");
        }
        this.saldo -= monto;
    }

    pagarCuotaMantenimiento() {
        if (this.consultarSaldo() < this.#cuotaMantenimiento) {
            throw new Error("Saldo insuficiente para pagar cuota de mantenimiento");
        }
        this.saldo -= this.#cuotaMantenimiento;
    }
    
    calcularIntereses() {
        if (this.consultarSaldo() < 0) {
            const intereses = Math.abs(this.consultarSaldo()) * 0.05; // Ejemplo de cálculo de intereses
            this.saldo -= intereses;
        }
    }

    emitirCheque(monto, beneficiario) {
        if (monto > this.consultarSaldo() + this.#sobregiroPermitido) {
            throw new Error("Saldo insuficiente para emitir cheque");
        }
        this.saldo -= monto;
        // Lógica para emitir el cheque al beneficiario
    }
}