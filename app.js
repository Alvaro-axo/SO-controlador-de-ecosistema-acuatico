const gestor = new GestorSensores();
gestor.agregarSensor(new SensorTemperatura());
gestor.agregarSensor(new SensorPH());
gestor.agregarSensor(new SensorSales());
gestor.agregarSensor(new SensorNivelAgua());

let segundosRestantes = 7;

function actualizarFecha() {
    const ahora = new Date();
    const opciones = { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' };
    document.getElementById('fecha-actual').textContent = ahora.toLocaleDateString('es-MX', opciones);
}

function renderizarSensores() {
    const contenedor = document.getElementById('lista-sensores');
    contenedor.innerHTML = '';

    gestor.sensores.forEach((sensor, index) => {
        const estadoConexion = sensor.obtenerEstadoConexion(); 
        const item = document.createElement('div');
        item.className = 'sensor-item';
        item.innerHTML = `
            <div>
                <div class="sensor-nombre">${sensor.nombre}</div>
                <small style="color:#93c5fd">Estado: ${estadoConexion}</small>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
                <span class="sensor-valor">${sensor.conectado ? sensor.valor + ' ' + sensor.unidad : '--'}</span>
                <button
                    class="badge-conexion ${sensor.conectado ? 'badge-on' : 'badge-off'}"
                    onclick="alternarSensor(${index})"
                    title="Clic para conectar o desconectar">
                    ${estadoConexion}
                </button>
            </div>
        `;
        contenedor.appendChild(item);
    });
}

function alternarSensor(index) {
    gestor.sensores[index].alternarConexion();
    actualizarInterfaz();
}

function renderizarPeces(cantidad) {
    const contenedor = document.getElementById('peces-contenedor');
    contenedor.innerHTML = '';

    for (let i = 0; i < cantidad; i++) {
        const pez = document.createElement('div');
        pez.className = 'pez';
        pez.textContent = '🐠';
        pez.style.top = `${35 + (i * 48) % 200}px`;
        pez.style.animationDelay = `${i * 1.4}s`;
        contenedor.appendChild(pez);
    }

    document.getElementById('peces-info').textContent = `${cantidad} ${cantidad === 1 ? 'pez activo' : 'peces activos'} en la pecera`;
}

function actualizarEstadoSistema() {
    const estado = gestor.evaluarSistemaGeneral();

    const luzRojo = document.getElementById('luz-rojo');
    const luzAmarillo = document.getElementById('luz-amarillo');
    const luzVerde = document.getElementById('luz-verde');
    const aguja = document.getElementById('medidor-aguja');
    const titulo = document.getElementById('estado-titulo');
    const desc = document.getElementById('estado-descripcion');
    const semTexto = document.getElementById('semaforo-texto');


    luzRojo.classList.remove('activa');
    luzAmarillo.classList.remove('activa');
    luzVerde.classList.remove('activa');

    if (estado === 'optimo') {
        luzVerde.classList.add('activa');
        aguja.style.transform = 'rotate(-60deg)';
        titulo.textContent = 'Óptimo';
        titulo.style.color = '#22c55e';
        desc.textContent = 'El ecosistema se encuentra en condiciones ideales.';
        semTexto.textContent = 'Agua en buen estado';
        renderizarPeces(5);
    } else if (estado === 'medio') {
        luzAmarillo.classList.add('activa');
        aguja.style.transform = 'rotate(0deg)';
        titulo.textContent = 'Medio';
        titulo.style.color = '#eab308';
        desc.textContent = 'Algunos parámetros requieren vigilancia.';
        semTexto.textContent = 'Precaución: condiciones medias';
        renderizarPeces(3);
    } else {
        luzRojo.classList.add('activa');
        aguja.style.transform = 'rotate(60deg)';
        titulo.textContent = 'Crítico';
        titulo.style.color = '#ef4444';
        desc.textContent = 'Atención inmediata: parámetro fuera de rango o sensor off.';
        semTexto.textContent = 'Alerta: ecosistema en mal estado';
        renderizarPeces(1);
    }
}

function actualizarInterfaz() {
    renderizarSensores();
    actualizarEstadoSistema();
    actualizarTirasReactivas();
    actualizarCargaBiologica();
}

function forzarActualizacion() {
    gestor.actualizarTodos();
    actualizarInterfaz();
    segundosRestantes = 7;
}

function cambiarVista(vista, boton) {
    document.querySelectorAll('.menu-item').forEach(b => b.classList.remove('active'));
    boton.classList.add('active');
}

actualizarFecha();
actualizarInterfaz();

setInterval(() => {
    actualizarFecha();
    segundosRestantes--;
    if (segundosRestantes <= 0) {
        gestor.actualizarTodos();
        actualizarInterfaz();
        segundosRestantes = 7;
    }
    document.getElementById('contador-seg').textContent = segundosRestantes;
}, 1000);

function actualizarCarga(porcentaje) {
    const circulo = document.getElementById('circulo-carga');
    const textoPorcentaje = document.getElementById('porcentaje-carga');
    const textoEstado = document.getElementById('texto-carga');
    const barra = document.getElementById('progreso-carga');

    if (!circulo) return;

    textoPorcentaje.textContent = porcentaje + '%';
    barra.style.width = porcentaje + '%';

    let color = '#22c55e';
    let estado = 'Baja';

    if (porcentaje > 40 && porcentaje <= 75) {
        color = '#a855f7';
        estado = 'Moderada';
    } else if (porcentaje > 75) {
        color = '#ef4444';
        estado = 'Alta';
    }

    circulo.style.background = `conic-gradient(${color} ${porcentaje}%, rgba(255, 255, 255, 0.1) 0)`;
    barra.style.background = color;
    textoEstado.textContent = estado;
}

function actualizarCargaBiologica() {
    const estado = gestor.evaluarSistemaGeneral();
    let porcentaje = 25;

    if (estado === 'optimo') {
        porcentaje = Math.floor(20 + Math.random() * 20);
    } else if (estado === 'medio') {
        porcentaje = Math.floor(45 + Math.random() * 30);
    } else {
        porcentaje = Math.floor(78 + Math.random() * 20);
    }

    actualizarCarga(porcentaje);
}

const btnAireacion = document.getElementById('btn-aireacion');
const btnFiltrado = document.getElementById('btn-filtrado');
const btnAlertas = document.getElementById('btn-alertas');

function aplicarControlSistema() {
    const burbujas = document.querySelector('.pecera-burbujas');
    const pecera = document.getElementById('pecera');
    const luzRojo = document.getElementById('luz-rojo');

    if (btnAireacion && burbujas) {
        burbujas.style.display = btnAireacion.checked ? 'block' : 'none';
    }

    if (btnFiltrado && pecera) {
        pecera.style.filter = btnFiltrado.checked ? 'none' : 'sepia(0.35) brightness(0.75) blur(1px)';
    }

    if (btnAlertas && luzRojo) {
        luzRojo.style.visibility = btnAlertas.checked ? 'visible' : 'hidden';
    }

    const estAireacion = document.getElementById('estado-aireacion');
    const estFiltrado = document.getElementById('estado-filtrado');
    const estAlertas = document.getElementById('estado-alertas');

    if (estAireacion && btnAireacion) {
        estAireacion.textContent = btnAireacion.checked ? 'Encendida' : 'Apagada';
        estAireacion.style.color = btnAireacion.checked ? '#22c55e' : '#ef4444';
    }
    if (estFiltrado && btnFiltrado) {
        estFiltrado.textContent = btnFiltrado.checked ? 'Activo' : 'Inactivo';
        estFiltrado.style.color = btnFiltrado.checked ? '#22c55e' : '#ef4444';
    }
    if (estAlertas && btnAlertas) {
        estAlertas.textContent = btnAlertas.checked ? 'Activadas' : 'Silenciadas';
        estAlertas.style.color = btnAlertas.checked ? '#22c55e' : '#eab308';
    }
}

if (btnAireacion) {
    btnAireacion.addEventListener('change', () => {
        console.log('Aireación:', btnAireacion.checked ? 'Encendida' : 'Apagada');
        aplicarControlSistema();
    });
}

if (btnFiltrado) {
    btnFiltrado.addEventListener('change', () => {
        console.log('Filtrado:', btnFiltrado.checked ? 'Encendido' : 'Apagado');
        aplicarControlSistema();
    });
}

if (btnAlertas) {
    btnAlertas.addEventListener('change', () => {
        console.log('Alertas:', btnAlertas.checked ? 'Activadas' : 'Desactivadas');
        aplicarControlSistema();
    });
}

aplicarControlSistema();
actualizarCargaBiologica();

function actualizarTirasReactivas() {
    const vCloro = document.getElementById('valor-cloro');
    if (!vCloro) return;

    const cloro = (Math.random() * 1.5).toFixed(1);
    const ph = (6.4 + Math.random() * 1.6).toFixed(1);
    const dureza = Math.floor(80 + Math.random() * 120);
    const alcalinidad = Math.floor(60 + Math.random() * 80);

    vCloro.textContent = `${cloro} mg/L`;
    document.getElementById('valor-ph').textContent = ph;
    document.getElementById('valor-dureza').textContent = `${dureza} mg/L`;
    document.getElementById('valor-alcalinidad').textContent = `${alcalinidad} mg/L`;

    const colorCloro = cloro <= 0.5 ? '#22c55e' : (cloro <= 1.0 ? '#facc15' : '#ef4444');
    const colorPh = (ph >= 6.8 && ph <= 7.5) ? '#22c55e' : ((ph >= 6.5 && ph <= 7.8) ? '#38bdf8' : '#ef4444');
    const colorDureza = (dureza >= 100 && dureza <= 150) ? '#a3e635' : '#f59e0b';
    const colorAlcalinidad = (alcalinidad >= 80 && alcalinidad <= 120) ? '#22c55e' : '#a855f7';

    document.getElementById('cuadro-cloro').style.background = colorCloro;
    document.getElementById('cuadro-ph').style.background = colorPh;
    document.getElementById('cuadro-dureza').style.background = colorDureza;
    document.getElementById('cuadro-alcalinidad').style.background = colorAlcalinidad;

    document.getElementById('punto-cloro').style.background = colorCloro;
    document.getElementById('punto-ph').style.background = colorPh;
    document.getElementById('punto-dureza').style.background = colorDureza;
    document.getElementById('punto-alcalinidad').style.background = colorAlcalinidad;
}

actualizarTirasReactivas();