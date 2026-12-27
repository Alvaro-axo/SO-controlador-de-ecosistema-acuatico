
//FECHA Y HORA
function actualizarFechaHora() {
    const ahora = new Date();

    const elementoFecha = document.getElementById("fecha");
    const elementoReloj = document.getElementById("reloj");

    const fechaActual = ahora.toLocaleDateString("es-MX", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    const horaActual = ahora.toLocaleTimeString("es-MX", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });

    if (elementoFecha) elementoFecha.textContent = fechaActual;
    if (elementoReloj) elementoReloj.textContent = horaActual;
}

actualizarFechaHora();
setInterval(actualizarFechaHora, 1000);

// BOTONES DE PERIODOS

document.addEventListener("DOMContentLoaded", function() {

    const btn24Horas = document.getElementById("btn24Horas");
    const btn7Dias = document.getElementById("btn7Dias");
    const btn30Dias = document.getElementById("btn30Dias");

    // INTERFAZ DE 24 HORAS
    if (btn24Horas) {
        btn24Horas.addEventListener("click", function() {
            window.location.href = "24horas.html";
        });
    }

    // INTERFAZ DE 7 DÍAS
    if (btn7Dias) {
        btn7Dias.addEventListener("click", function() {

            document.querySelectorAll(".periodo").forEach(boton => {
                boton.classList.remove("seleccionado");
            });

            this.classList.add("seleccionado");

            actualizarGraficas("7");
        });
    }

    // INTERFAZ DE 30 DÍAS
    if (btn30Dias) {
        btn30Dias.addEventListener("click", function() {
            window.location.href = "30dias.html";
        });
    }

    // INICIALIZAR CONTENIDO
    mostrarLecturas();
    mostrarHistorial();
    actualizarGraficas("7");

});

const colores = {
    temperatura: "#20C8F4",
    ph: "#18D58A",
    oxigeno: "#A56AF5",
    conductividad: "#FFAD28",
    actual: "#16BCE9",
    promedio: "#9BDCF4"
};

// DATOS DE LOS 7 DÍAS

const datos7Dias = {
    etiquetas: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
    temperatura: [24.2, 26.3, 25.2, 24.8, 26.7, 25.3, 26.5],
    ph: [6.8, 7.8, 7.1, 7.5, 8.4, 7.2, 8.0],
    oxigeno: [5.0, 5.8, 5.7, 5.4, 6.2, 5.8, 6.1],
    conductividad: [10.2, 12.4, 11.4, 11.2, 12.7, 10.9, 11.6]
};

// DATOS DE 24 HORAS

const datos24Horas = {
    etiquetas: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"],
    temperatura: [23.5, 23.8, 24.2, 24.8, 25.1, 24.8],
    ph: [6.8, 6.9, 7.0, 7.2, 7.1, 7.2],
    oxigeno: [5.8, 5.9, 6.1, 6.5, 6.4, 6.5],
    conductividad: [10.1, 10.4, 10.8, 11.2, 11.4, 11.5]
};

// DATOS DE 30 DÍAS
const datos30Dias = {
    etiquetas: ["1", "5", "10", "15", "20", "25", "30"],
    temperatura: [23.8, 24.5, 25.1, 24.7, 25.5, 24.9, 26.0],
    ph: [6.7, 6.9, 7.1, 7.0, 7.3, 7.2, 7.4],
    oxigeno: [5.2, 5.5, 5.8, 5.7, 6.0, 6.2, 6.5],
    conductividad: [10.0, 10.5, 11.0, 11.2, 11.5, 11.8, 12.0]
};

// LECTURAS ACTUALES

const lecturasActuales = [
    {
        icono: "bi-thermometer-half",
        nombre: "Temperatura",
        valor: "24.8 °C"
    },
    {
        icono: "bi-droplet-half",
        nombre: "pH",
        valor: "7.2"
    },
    {
        icono: "bi-water",
        nombre: "Oxígeno",
        valor: "6.5 mg/L"
    },
    {
        icono: "bi-lightning-charge-fill",
        nombre: "Conductividad",
        valor: "320 µS/cm"
    }
];

function mostrarLecturas() {

    const contenedor = document.getElementById("ecCurrentReadings");

    if (!contenedor) return;

    contenedor.innerHTML = lecturasActuales.map(lectura => `
        <div class="ec-reading">

            <div class="ec-reading-icon">
                <i class="bi ${lectura.icono}"></i>
            </div>

            <div>
                <div class="ec-reading-name">${lectura.nombre}</div>
                <span class="ec-reading-state">En rango</span>
            </div>

            <div class="ec-reading-value">${lectura.valor}</div>

        </div>
    `).join("");
}

// HISTORIAL DE LECTURAS

const historial = [
    ["14 Dic", "10:45", "24.8 °C", "7.2", "6.5 mg/L", "320 µS/cm"],
    ["14 Dic", "10:30", "24.7 °C", "7.1", "6.4 mg/L", "318 µS/cm"],
    ["14 Dic", "10:15", "24.5 °C", "7.0", "6.3 mg/L", "315 µS/cm"],
    ["14 Dic", "10:00", "24.3 °C", "6.9", "6.1 mg/L", "312 µS/cm"],
    ["14 Dic", "09:45", "24.1 °C", "6.8", "6.0 mg/L", "310 µS/cm"]
];

function mostrarHistorial() {

    const tabla = document.getElementById("ecHistory");

    if (!tabla) return;

    tabla.innerHTML = historial.map(fila => `
        <tr>
            ${fila.map(dato => `<td>${dato}</td>`).join("")}
            <td><span class="ec-tag">OK</span></td>
        </tr>
    `).join("");
}

// VARIABLES DE LAS GRÁFICAS

let graficaLineas = null;
let graficaBarras = null;

// ACTUALIZAR GRÁFICAS

function actualizarGraficas(periodo = "7") {

    if (typeof Chart === "undefined") {
        console.error("Chart.js no está disponible.");
        return;
    }

    const canvasLineas = document.getElementById("ecLineChart");
    const canvasBarras = document.getElementById("ecBarChart");

    if (!canvasLineas || !canvasBarras) return;

    let datos;

    if (periodo === "24") {
        datos = datos24Horas;
    } else if (periodo === "30") {
        datos = datos30Dias;
    } else {
        datos = datos7Dias;
    }

    // GRÁFICA DE LÍNEAS

    if (graficaLineas) {
        graficaLineas.destroy();
    }

    graficaLineas = new Chart(canvasLineas, {

        type: "line",

        data: {
            labels: datos.etiquetas,

            datasets: [
                {
                    label: "Temperatura",
                    data: datos.temperatura,
                    borderColor: colores.temperatura,
                    backgroundColor: colores.temperatura + "22",
                    tension: 0.35,
                    fill: false,
                    borderWidth: 3,
                    pointRadius: 4,
                    yAxisID: "y"
                },
                {
                    label: "pH",
                    data: datos.ph,
                    borderColor: colores.ph,
                    backgroundColor: colores.ph + "22",
                    tension: 0.35,
                    fill: false,
                    borderWidth: 3,
                    pointRadius: 4,
                    yAxisID: "y1"
                },
                {
                    label: "Oxígeno",
                    data: datos.oxigeno,
                    borderColor: colores.oxigeno,
                    backgroundColor: colores.oxigeno + "22",
                    tension: 0.35,
                    fill: false,
                    borderWidth: 3,
                    pointRadius: 4,
                    yAxisID: "y1"
                },
                {
                    label: "Conductividad",
                    data: datos.conductividad,
                    borderColor: colores.conductividad,
                    backgroundColor: colores.conductividad + "22",
                    tension: 0.35,
                    fill: false,
                    borderWidth: 3,
                    pointRadius: 4,
                    yAxisID: "y1"
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
              legend: {
                display: true,
                labels: {
                  color: "#eef8ff",
                  usePointStyle: false,
                  boxWidth: 12,
                  boxHeight: 12,
                  padding: 12
                }
              }
            },

            scales: {
                x: {
                    ticks: {
                        color: "#dceeff"
                    },
                    grid: {
                        color: "#ffffff12"
                    }
                },

                y: {
                    position: "left",
                    beginAtZero: true,
                    ticks: {
                        color: "#dceeff"
                    },
                    grid: {
                        color: "#ffffff18"
                    }
                },

                y1: {
                    position: "right",
                    beginAtZero: true,
                    ticks: {
                        color: "#dceeff"
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });

    // GRÁFICA DE BARRAS

    if (graficaBarras) {
        graficaBarras.destroy();
    }

    const promedio = arreglo =>
        arreglo.reduce((total, valor) => total + valor, 0) / arreglo.length;

    graficaBarras = new Chart(canvasBarras, {

        type: "bar",

        data: {
            labels: [
                "Temperatura",
                "pH",
                "Oxígeno",
                "Conductividad"
            ],

            datasets: [
                {
                    label: "Actual",
                    data: [
                        datos.temperatura[datos.temperatura.length - 1],
                        datos.ph[datos.ph.length - 1],
                        datos.oxigeno[datos.oxigeno.length - 1],
                        datos.conductividad[datos.conductividad.length - 1]
                    ],
                    backgroundColor: colores.actual,
                    borderRadius: 5
                },

                {
                    label: "Promedio",
                    data: [
                        promedio(datos.temperatura),
                        promedio(datos.ph),
                        promedio(datos.oxigeno),
                        promedio(datos.conductividad)
                    ],
                    backgroundColor: colores.promedio,
                    borderRadius: 5
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    labels: {
                        color: "#eef8ff"
                    }
                }
            },

            scales: {
                x: {
                    ticks: {
                        color: "#dceeff"
                    },
                    grid: {
                        color: "#ffffff12"
                    }
                },

                y: {
                    beginAtZero: true,
                    ticks: {
                        color: "#dceeff"
                    },
                    grid: {
                        color: "#ffffff18"
                    }
                }
            }
        }
    });

}
