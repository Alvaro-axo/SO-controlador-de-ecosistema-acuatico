
// EcoControl - Datos y Gráficas

const valoresActuales = {
    temperatura: 24.8,
    ph: 7.2,
    sales: 0.50,
    nivel: 92
};

const parametros = [
    {key:"temperatura", nombre:"Temperatura", unidad:"°C", min:22, max:26, color:"#20c8f3"},
    {key:"ph", nombre:"pH", unidad:"pH", min:6.5, max:7.8, color:"#18d994"},
    {key:"sales", nombre:"Sales", unidad:"ppt", min:0.1, max:1.0, color:"#a477ff"},
    {key:"nivel", nombre:"Nivel del agua", unidad:"%", min:80, max:100, color:"#ffb52e"}
];

const registros24h = [
    {hora:"00:00",temperatura:24.0,ph:7.0,sales:0.40,nivel:90},
    {hora:"04:00",temperatura:24.3,ph:7.1,sales:0.50,nivel:91},
    {hora:"08:00",temperatura:24.5,ph:7.2,sales:0.60,nivel:93},
    {hora:"12:00",temperatura:24.2,ph:7.0,sales:0.50,nivel:92},
    {hora:"16:00",temperatura:25.0,ph:7.3,sales:0.70,nivel:94},
    {hora:"20:00",temperatura:24.6,ph:7.2,sales:0.50,nivel:92},
    {hora:"24:00",temperatura:24.8,ph:7.2,sales:0.50,nivel:92}
];

const historial = [
    {hora:"10:45",temperatura:24.8,ph:7.2,sales:0.50,nivel:92},
    {hora:"10:30",temperatura:24.7,ph:7.1,sales:0.48,nivel:91},
    {hora:"10:15",temperatura:24.5,ph:7.0,sales:0.46,nivel:93},
    {hora:"10:00",temperatura:24.3,ph:6.9,sales:0.45,nivel:92},
    {hora:"09:45",temperatura:24.1,ph:6.8,sales:0.43,nivel:90},
    {hora:"09:30",temperatura:24.2,ph:7.0,sales:0.47,nivel:91},
    {hora:"09:15",temperatura:24.4,ph:7.1,sales:0.49,nivel:92},
    {hora:"09:00",temperatura:24.6,ph:7.2,sales:0.50,nivel:94}
];

function normalizar(valor, minimo, maximo) {
    return Math.max(0, Math.min(100,
        ((valor - minimo) / (maximo - minimo)) * 100
    ));
}

function estadoSensor(valor, minimo, maximo, margen) {
    if (valor >= minimo && valor <= maximo) return "Óptimo";
    if (valor >= minimo - margen && valor <= maximo + margen) return "Medio";
    return "Revisar";
}

// FECHA Y HORA

function actualizarFecha() {
    document.getElementById("fechaHora").textContent =
        new Date().toLocaleString("es-MX", {
            day:"2-digit",
            month:"short",
            year:"numeric",
            hour:"2-digit",
            minute:"2-digit"
        });
}

// TARJETAS DE SENSORES

function actualizarTarjetas() {
    const items = [
        ["Temperatura", valoresActuales.temperatura.toFixed(1) + " °C",
            estadoSensor(valoresActuales.temperatura,22,26,4)],

        ["Ph", valoresActuales.ph.toFixed(1),
            estadoSensor(valoresActuales.ph,6.5,7.8,.6)],

        ["Sales", valoresActuales.sales.toFixed(2) + " ppt",
            estadoSensor(valoresActuales.sales,.1,1,.5)],

        ["Nivel", valoresActuales.nivel.toFixed(0) + " %",
            estadoSensor(valoresActuales.nivel,80,100,20)]
    ];

    items.forEach(([id,valor,estado]) => {
        document.getElementById("valor" + id).textContent = valor;

        const estadoEl = document.getElementById("estado" + id);
        estadoEl.textContent = estado;

        estadoEl.style.color =
            estado === "Óptimo" ? "#00e676" :
            estado === "Medio" ? "#ffca58" : "#ff7b85";
    });
}

// GRÁFICA DE EVOLUCIÓN

function crearGraficaEvolucion() {
    const datasets = parametros.map(p => ({
        label: p.nombre,
        data: registros24h.map(d =>
            Number(normalizar(d[p.key],p.min,p.max).toFixed(1))
        ),
        borderColor: p.color,
        backgroundColor: p.color,
        tension: .35,
        borderWidth: 2.5,
        pointRadius: 3,
        pointHoverRadius: 5
    }));

    const graficaAnterior = Chart.getChart("graficaEvolucion");
    if (graficaAnterior) graficaAnterior.destroy();

    new Chart(document.getElementById("graficaEvolucion"), {
        type: "line",

        data: {
            labels: registros24h.map(d => d.hora),
            datasets: datasets
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: "index",
                intersect: false
            },

            plugins: {
                legend: {
                    labels: {
                        color: "#e6f2ff",
                        usePointStyle: true,
                        boxWidth: 8
                    }
                },

                tooltip: {
                    callbacks: {
                        label: c =>
                            `${c.dataset.label}: ${c.parsed.y.toFixed(1)} / 100 (índice normalizado)`
                    }
                }
            },

            scales: {
                x: {
                    ticks: {color:"#c8d9eb"},
                    grid: {color:"rgba(140,180,220,.12)"}
                },

                y: {
                    min: 0,
                    max: 100,
                    title: {
                        display: true,
                        text: "Índice normalizado",
                        color: "#c8d9eb"
                    },
                    ticks: {color:"#c8d9eb"},
                    grid: {color:"rgba(140,180,220,.12)"}
                }
            }
        }
    });
}

// GRÁFICA COMPARATIVA

function crearGraficaComparativa() {
    const promedios = {
        temperatura:24.4,
        ph:7.1,
        sales:.48,
        nivel:92
    };

    const labels = parametros.map(p => p.nombre);

    const actual = parametros.map(p =>
        Number(normalizar(valoresActuales[p.key],p.min,p.max).toFixed(1))
    );

    const promedio = parametros.map(p =>
        Number(normalizar(promedios[p.key],p.min,p.max).toFixed(1))
    );

    new Chart(document.getElementById("graficaComparativa"), {
        type: "bar",

        data: {
            labels: labels,
            datasets: [
                {
                    label: "Actual",
                    data: actual,
                    backgroundColor: "#16bce9",
                    borderRadius: 6
                },
                {
                    label: "Promedio",
                    data: promedio,
                    backgroundColor: "#9870ed",
                    borderRadius: 6
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    labels: {
                        color: "#e6f2ff",
                        usePointStyle: true,
                        boxWidth: 9
                    }
                },

                tooltip: {
                    callbacks: {
                        label: c =>
                            `${c.dataset.label}: ${c.parsed.y.toFixed(1)} / 100 (índice)`
                    }
                }
            },

            scales: {
                x: {
                    ticks: {color:"#d7e7f7"},
                    grid: {display:false}
                },

                y: {
                    min: 0,
                    max: 100,
                    ticks: {color:"#c8d9eb"},
                    title: {
                        display: true,
                        text: "Índice normalizado",
                        color: "#c8d9eb"
                    },
                    grid: {color:"rgba(140,180,220,.12)"}
                }
            }
        }
    });
}

// HISTORIAL DE LECTURAS

function dibujarHistorial() {
    const tbody = document.getElementById("cuerpoHistorial");
    tbody.innerHTML = "";

    historial.forEach(r => {
        const estados = [
            estadoSensor(r.temperatura,22,26,4),
            estadoSensor(r.ph,6.5,7.8,.6),
            estadoSensor(r.sales,.1,1,.5),
            estadoSensor(r.nivel,80,100,20)
        ];

        const estado = estados.includes("Revisar") ? "mal" :
            estados.includes("Medio") ? "medio" : "";

        const texto = estado === "mal" ? "Revisar" :
            estado === "medio" ? "Atención" : "OK";

        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${r.hora}</td>
            <td>${r.temperatura.toFixed(1)} °C</td>
            <td>${r.ph.toFixed(1)}</td>
            <td>${r.sales.toFixed(2)} ppt</td>
            <td>${r.nivel} %</td>
            <td>
                <span class="estado-etiqueta ${estado}">${texto}</span>
            </td>
        `;

        tbody.appendChild(tr);
    });
}

// DESCARGAR HISTORIAL CSV

document.getElementById("descargarCsv").addEventListener("click", () => {
    const filas = [
        ["Hora","Temperatura °C","pH","Sales ppt","Nivel %","Estado"]
    ];

    historial.forEach(r => {
        filas.push([
            r.hora,
            r.temperatura,
            r.ph,
            r.sales,
            r.nivel,
            "Demostrativo"
        ]);
    });

    const csv = filas.map(f => f.join(",")).join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
        type:"text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "historial_ecocontrol_24hrs.csv";
    a.click();

    URL.revokeObjectURL(url);
});

// INICIAR SISTEMA

actualizarFecha();
setInterval(actualizarFecha, 60000);

actualizarTarjetas();
crearGraficaEvolucion();
crearGraficaComparativa();
dibujarHistorial();
