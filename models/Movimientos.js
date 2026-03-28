class Movimientos{
    localStorageKey = 'movimientos';

    #idMovimiento;
    #fecha;
    #tipoMovimiento;
    #monto;
    #descripcion;
    saldoPostMovimiento;

    constructor(idMovimiento, fecha, tipoMovimiento, monto, descripcion, saldoPostMovimiento) {
        this.#idMovimiento = idMovimiento;
        this.#fecha = fecha;
        this.#tipoMovimiento = tipoMovimiento;
        this.#monto = monto;
        this.#descripcion = descripcion;
        this.saldoPostMovimiento = saldoPostMovimiento;
    }

    //getters y setters para los atributos privados de movimientos
    get idMovimiento() {
        return this.#idMovimiento;
    }
    set idMovimiento(idMovimiento) {
        this.#idMovimiento = idMovimiento;
    }   
    get fecha() {
        return this.#fecha;
    }
    set fecha(fecha) {
    }
    get tipoMovimiento() {
        return this.#tipoMovimiento;
    }   
    set tipoMovimiento(tipoMovimiento) {
        this.#tipoMovimiento = tipoMovimiento;
    }
    get monto() {
        return this.#monto;
    }
    set monto(monto) {
        this.#monto = monto;
    }
    get descripcion() {
        return this.#descripcion;
    }
    set descripcion(descripcion) {
        this.#descripcion = descripcion;
    }
    get saldoPostMovimiento() {
        return this.saldoPostMovimiento;
    }
    set saldoPostMovimiento(saldoPostMovimiento) {
        this.saldoPostMovimiento = saldoPostMovimiento;
    }

    //metodos para la clase Movimientos

    registrarMovimiento(cuenta, tipoMovimiento, monto, descripcion) {
        const fecha = new Date();
        const idMovimiento = Math.floor(Math.random() * 1000000);   
        const nuevoMovimiento = new Movimientos(idMovimiento, fecha, tipoMovimiento, monto, descripcion, cuenta.consultarSaldo());
        // Guardar el movimiento en el localStorage
        this.localStorage.setItem(this.localStorageKey, JSON.stringify(nuevoMovimiento));
    }

    obtenerMovimientos() {
        const movimientosJSON = this.localStorage.getItem(this.localStorageKey);
        if (movimientosJSON) {
            this.movimientos = JSON.parse(movimientosJSON);
        } else {
            this.movimientos = [];
        }
    }    
}