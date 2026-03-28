class TarjetaCredito {
    #nroTarjeta;
    #fechaVencimiento;
    #cvv;
    #cupoTotal;
    #cupoDisponible;
    #tasaInteres;
    #deudaActual;
    #estadoTarjeta;

    constructor(nroTarjeta, fechaVencimiento, cvv, cupoTotal, tasaInteres) {
        this.#nroTarjeta = nroTarjeta;
        this.#fechaVencimiento = fechaVencimiento;
        this.#cvv = cvv;
        this.#cupoTotal = cupoTotal;
        this.#cupoDisponible = cupoTotal; 
        this.#tasaInteres = tasaInteres;
        this.#deudaActual = 0; 
        this.#estadoTarjeta = "Activa"; 
    }

    //getters y setters para los atributos privados de TarjetaCredito
    get nroTarjeta() {
        return this.#nroTarjeta;
    }
    set nroTarjeta(nroTarjeta) {
        this.#nroTarjeta = nroTarjeta;
    }   
    get fechaVencimiento() {
        return this.#fechaVencimiento;
    }
    set fechaVencimiento(fechaVencimiento) {
        this.#fechaVencimiento = fechaVencimiento;
    }
    get cvv() {
        return this.#cvv;
    }
    set cvv(cvv) {
        this.#cvv = cvv;
    }
    get cupoTotal() {
        return this.#cupoTotal;
    }
    set cupoTotal(cupoTotal) {
        this.#cupoTotal = cupoTotal;
    }   
    get cupoDisponible() {
        return this.#cupoDisponible;
    }
    set cupoDisponible(cupoDisponible) {
        this.#cupoDisponible = cupoDisponible;
    }
    get tasaInteres() {
        return this.#tasaInteres;
    }
    set tasaInteres(tasaInteres) {
        this.#tasaInteres = tasaInteres;
    }
    get deudaActual() {
        return this.#deudaActual;
    }
    set deudaActual(deudaActual) {
        this.#deudaActual = deudaActual;
    }
    get estadoTarjeta() {
        return this.#estadoTarjeta;
    }  
    set estadoTarjeta(estadoTarjeta) {
        this.#estadoTarjeta = estadoTarjeta;
    }

    //metodos de la clase TarjetaCredito
    realizarCompra(monto) {
        if (monto > this.#cupoDisponible) {
            throw new Error("Cupo insuficiente para realizar la compra");
        }
        this.#cupoDisponible -= monto;
        this.#deudaActual += monto;
    }  
    pagarDeuda(monto) {
        if (monto > this.#deudaActual) {
            throw new Error("Monto de pago excede la deuda actual");
        }
        this.#deudaActual -= monto;
        this.#cupoDisponible += monto;
    }
    consultarCupoDisponible() {
        return this.#cupoDisponible;
    }
    calcularIntereses() {
        const intereses = this.#deudaActual * this.#tasaInteres;
        this.#deudaActual += intereses;
    }
    bloquearTarjeta() {
        this.#estadoTarjeta = "Bloqueada";
    }
    desbloquearTarjeta() {
        this.#estadoTarjeta = "Activa";
    }
    aplicarIntereses() {
        if (this.#deudaActual > 0) {
            const intereses = this.#deudaActual * this.#tasaInteres;
            this.#deudaActual += intereses;
        }
    }
    validarLimiteRetiro(monto) {
        if (monto > this.#cupoDisponible) {
            throw new Error("Cupo insuficiente para realizar el retiro");
        }
        this.#cupoDisponible -= monto;
        this.#deudaActual += monto;
    }

}