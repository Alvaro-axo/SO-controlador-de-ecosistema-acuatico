class Sensor {
    constructor(id, nombre, unidad, minOptimo, maxOptimo, minMedio, maxMedio, valorInicial, conectado = true) {
        this.id = id;
        this.nombre = nombre;
        this.unidad = unidad;
        this.minOptimo = minOptimo;
        this.maxOptimo = maxOptimo;
        this.minMedio = minMedio;
        this.maxMedio = maxMedio;
        this.valor = valorInicial;
        this.conectado = conectado;
    }

    obtenerEstadoConexion() {
        return this.conectado ? "on" : "off";
    }

    alternarConexion() {
        this.conectado = !this.conectado;
    }

    evaluarCondicion() {
        if (!this.conectado) return "mal";
        if (this.valor >= this.minOptimo && this.valor <= this.maxOptimo) {
            return "optimo";
        }
        if (this.valor >= this.minMedio && this.valor <= this.maxMedio) {
            return "medio";
        }
        return "mal";
    }

    leer() {
        if (!this.conectado) return this.valor;
        const variacion = (Math.random() - 0.5) * 1.2;
        this.valor = Number((this.valor + variacion).toFixed(1));
        return this.valor;
    }
}

class SensorTemperatura extends Sensor {
    constructor() {
        super("temperatura", "Temperatura", "°C", 22, 26, 18, 29, 24.8, true);
    }
}

class SensorPH extends Sensor {
    constructor() {
        super("ph", "pH", "pH", 6.5, 7.8, 6.0, 8.4, 7.2, true);
    }
    leer() {
        if (!this.conectado) return this.valor;
        const variacion = (Math.random() - 0.5) * 0.4;
        this.valor = Number(Math.max(4.5, Math.min(9.5, this.valor + variacion)).toFixed(1));
        return this.valor;
    }
}

class SensorSales extends Sensor {
    constructor() {
        super("sales", "Sales", "ppt", 0.1, 1.0, 0.0, 2.0, 0.5, true);
    }
    leer() {
        if (!this.conectado) return this.valor;
        const variacion = (Math.random() - 0.5) * 0.3;
        this.valor = Number(Math.max(0, Math.min(4.0, this.valor + variacion)).toFixed(2));
        return this.valor;
    }
}

class SensorNivelAgua extends Sensor {
    constructor() {
        super("nivel", "Nivel de agua", "%", 80, 100, 60, 100, 92, true);
    }
    leer() {
        if (!this.conectado) return this.valor;
        const variacion = (Math.random() - 0.5) * 5;
        this.valor = Number(Math.max(10, Math.min(100, this.valor + variacion)).toFixed(0));
        return this.valor;
    }
}

class GestorSensores {
    constructor() {
        this.sensores = [];
    }

    agregarSensor(sensor) {
        this.sensores.push(sensor);
    }

    actualizarTodos() {
        this.sensores.forEach(sensor => sensor.leer());
    }

    evaluarSistemaGeneral() {
        let hayMedio = false;
        for (const sensor of this.sensores) {
            const estado = sensor.evaluarCondicion();
            if (estado === "mal") return "mal";
            if (estado === "medio") hayMedio = true;
        }
        return hayMedio ? "medio" : "optimo";
    }
}