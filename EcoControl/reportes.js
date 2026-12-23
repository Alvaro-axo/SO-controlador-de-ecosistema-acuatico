console.log("EcoControl conectado correctamente");

// Fecha y hora del sistema//

function actualizarFechaHora(){
    const ahora = new Date();

    const fecha = ahora.toLocaleDateString("es-MX",{
        day: "numeric",
        month: "short",
        year: "numeric",
    });

    const hora = ahora.toLocaleTimeString("es-MX",{
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    });

    document.getElementById("fechaHora").textContent=
        fecha + " · " + hora;
}

actualizarFechaHora();
setInterval(actualizarFechaHora, 1000);

Chart.defaults.font.family = "'Roboto Condensed', sans-serif";
const lienzoParametros = document.getElementById("graficaParametros");
const graficaReporte = new Chart(lienzoParametros, {

    type: "line",

    data: {
        labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],

        datasets: [
        {
            label: "Temperatura",
            data: [85, 85, 84, 89, 86, 86, 91],
            borderColor: "#21d5ff",
            backgroundColor: "#21d5ff"
        },
        {
            label: "pH",
            data: [56, 59, 56, 61, 59, 59, 60],
            borderColor: "#2ed77c",
            backgroundColor: "#2ed77c"
        },
        {
            label: "Sales",
            data: [40, 40, 39, 44, 42, 44, 45],
            borderColor: "#9e7aed",
            backgroundColor: "#9e7aed"
        },
        {
            label: "Nivel del agua",
            data: [72, 72, 70, 76, 75, 75, 77],
            borderColor: "#ffc74c",
            backgroundColor: "#ffc74c"
        }
      ]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        elements: {
            line: {
                tension: 0.4,
                borderWidth: 2
            },
        point: {
            radius: 3
          }
        },
        plugins: {
            legend: {
                labels: {
                    color: "white",
                    usePointStyle: true,
                    boxWidth: 8,
                    font: {
                        size: 10
                    }
                }
            }
        },

        scales: {
            x: {
                ticks: { color: "white"},
                grid: { color: "#254d73"}
            },
            y: {
                min: 0,
                max: 100,
                ticks: {
                     color: "white",
                     stepSize: 20,
                     autoSkip: false
                    },
                grid: { color: "#254d73"}
            }
        }
    }
});

// Historial de reportes
const reportesHistorial = [
    { tipo: "Reporte Diario", fecha: "13/12/2026 · 09:15" },
    { tipo: "Reporte Semanal", fecha: "07/12/2026 · 10:20" },
    { tipo: "Reporte Diario", fecha: "06/12/2026 · 08:50" },
    { tipo: "Reporte Semanal", fecha: "30/11/2026 · 11:10" }
];

// Mostrar historial de reportes

const lista = document.getElementById("listaHistorial");

const plantilla = lista.querySelector(".historial-item");

reportesHistorial.forEach(reporte => {

    const nuevoReporte = plantilla.cloneNode(true);

    nuevoReporte.querySelector("h3").textContent = reporte.tipo;

    nuevoReporte.querySelector("p").textContent = reporte.fecha;

    lista.appendChild(nuevoReporte);

});

// Funcionamiento del voton ver//
lista.addEventListener("click", function(evento) {

    const boton = evento.target.closest(".historial-ver");

    if (!boton) return;

    const reporte = boton.closest(".historial-item");

    const tipo = reporte.querySelector("h3").textContent;

    const fecha = reporte.querySelector("p").textContent;

    alert(tipo + "\nFecha: " + fecha);

});

// Funcionamiento del botón Descargar

lista.addEventListener("click", function(evento) {

    const boton = evento.target.closest(".historial-descargar");

    if (!boton) return;

    const reporte = boton.closest(".historial-item");

    const tipo = reporte.querySelector("h3").textContent;
    const fecha = reporte.querySelector("p").textContent;

    const contenido = "Tipo,Fecha\n" + tipo + "," + fecha;

    const archivo = new Blob([contenido], {
        type: "text/csv;charset=utf-8"
    });

    const url = URL.createObjectURL(archivo);

    const enlace = document.createElement("a");

    enlace.href = url;
    enlace.download = tipo + ".csv";
    enlace.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

});