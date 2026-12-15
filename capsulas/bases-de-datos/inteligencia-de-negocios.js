const capsulaInteligenciaDeNegocios = {
    activar,
    orden: 301,
    titulo: "Inteligencia de Negocios (BI), Data Warehousing y Toma de Decisiones",
    imagenPortada: "assets/visuales/bases-de-datos/inteligencia-de-negocios.png",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Arquitectura de integración ETL hacia Data Warehouse y tableros ejecutivos de Inteligencia de Negocios.",
    urlAbrir: "capsulas/bases-de-datos/inteligencia-de-negocios/inteligencia-de-negocios.html",
    area: "Datos, sistemas de información e inteligencia artificial",
    asignatura: "Bases de Datos",
    resumenCorto: "Comprende cómo funcionan los procesos ETL, los almacenes de datos (Data Warehouse), el análisis OLAP y los tableros de KPIs en la toma de decisiones.",
    objetivo: "Analizar la arquitectura y los componentes clave de Inteligencia de Negocios para diferenciar sistemas transaccionales (OLTP) de sistemas analíticos (OLAP) y aplicarlos a casos reales.",
    duracion: "12 min",
    nivel: "Intermedio",
    formato: "Simulador de flujo BI y ejercicios interactivos",
    tags: ["Sistemas de Información", "Business Intelligence", "Data Warehouse", "ETL", "OLAP", "KPIs"],
    explicacion: "La Inteligencia de Negocios integra y transforma datos históricos desde fuentes operativas (OLTP) hacia repositorios analíticos como un Data Warehouse o Data Mart, facilitando el análisis multidimensional (OLAP) y la toma de decisiones con indicadores (KPIs).",
    recursoHtml: `<div id="unidad-uma-bi" class="bg-gradient-to-br from-purple-50 via-slate-50 to-rose-50/40 p-5 sm:p-6 rounded-2xl border-2 border-purple-200 space-y-6 text-slate-800 shadow-inner">
        <div class="bg-white p-4 sm:p-5 rounded-xl border-l-4 border-purple-700 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-bold uppercase tracking-wider bg-purple-100 text-purple-900 px-2.5 py-0.5 rounded-full">
                    1. Inteligencia de Negocios (BI)
                </span>
                <span class="text-[11px] font-semibold text-slate-500">Sistemas de Información • 12 min</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Los sistemas <strong>OLTP</strong> registran operaciones diarias, mientras que <strong>BI y Data Warehousing</strong> consolidan datos históricos mediante <strong>ETL</strong> para explorar tendencias con <strong>OLAP</strong> y monitorear <strong>KPIs</strong> estratégicos.
            </p>
        </div>

        <div class="bg-white p-4 sm:p-5 rounded-xl border border-purple-200 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <h4 class="font-bold text-slate-900 text-sm sm:text-base">2. Simulador Rápido del Flujo Analítico</h4>
                <div class="flex flex-wrap gap-1.5">
                    <button type="button" data-bi-step="oltp" id="btn-uma-bi-oltp" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-purple-700 text-white transition">OLTP</button>
                    <button type="button" data-bi-step="etl" id="btn-uma-bi-etl" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 transition">ETL</button>
                    <button type="button" data-bi-step="dw" id="btn-uma-bi-dw" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 transition">Data Warehouse</button>
                    <button type="button" data-bi-step="kpi" id="btn-uma-bi-kpi" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 transition">Dashboard KPI</button>
                </div>
            </div>
            <div id="visor-uma-bi-estado" class="text-xs font-bold text-purple-800">OLTP: Transacciones operativas diarias listas para capturarse.</div>
            <pre id="visor-uma-bi-sql" class="bg-slate-900 text-purple-200 p-3 rounded-xl font-mono text-xs overflow-x-auto"><code>SELECT id_venta, fecha_venta, monto FROM Ventas_POS WHERE fecha_venta = CURRENT_DATE;</code></pre>
        </div>
    </div>`,
    ejercicioPregunta: "¿Cuál es la función principal de un proceso ETL dentro de una arquitectura de Inteligencia de Negocios?",
    opciones: [
        "Extraer datos de diversas fuentes, limpiarlos/transformarlos y cargarlos en el almacén analítico",
        "Reemplazar el firewall de red de la base de datos transaccional",
        "Imprimir facturas fiscales en el punto de venta"
    ],
    respuestaCorrecta: 0,
    retroalimentacionCorrecta: "¡Correcto! ETL (Extract, Transform, Load) integra y estandariza datos para el análisis histórico.",
    retroalimentacionIncorrecta: "Revisa las siglas ETL: Extract (Extraer), Transform (Transformar) y Load (Cargar) hacia el repositorio analítico."
};

const pasosBiUma = {
    oltp: {
        estado: "OLTP: Transacciones operativas diarias listas para capturarse.",
        colorClass: "text-xs font-bold text-purple-800",
        sql: "SELECT id_venta, fecha_venta, monto FROM Ventas_POS WHERE fecha_venta = CURRENT_DATE;"
    },
    etl: {
        estado: "ETL: Limpieza de nulos, homologación de fechas/moneda y carga estructurada.",
        colorClass: "text-xs font-bold text-sky-700",
        sql: "-- Transformación:\nCOALESCE(monto, 0) AS monto_mxn,\nCAST(fecha_venta AS DATE) AS fecha_limpia"
    },
    dw: {
        estado: "DATA WAREHOUSE: Modelo dimensional histórico (Hechos + Dimensiones).",
        colorClass: "text-xs font-bold text-emerald-700",
        sql: "SELECT t.anio, s.sucursal, SUM(v.monto_mxn) AS total_ventas\nFROM Fact_Ventas v JOIN Dim_Tiempo t ON v.id_fecha = t.id\nJOIN Dim_Sucursal s ON v.id_sucursal = s.id GROUP BY t.anio, s.sucursal;"
    },
    kpi: {
        estado: "DASHBOARD KPI: Indicadores visuales para tomar decisiones estratégicas.",
        colorClass: "text-xs font-bold text-rose-700",
        sql: "-- KPI Monitoreado: Margen Bruto Trimestral y Rotación por Sucursal"
    }
};

function cambiarPasoBiUma(contenedor, paso) {
    const dato = pasosBiUma[paso] || pasosBiUma.oltp;
    const estadoEl = contenedor.querySelector("#visor-uma-bi-estado");
    const sqlEl = contenedor.querySelector("#visor-uma-bi-sql");

    if (estadoEl) {
        estadoEl.textContent = dato.estado;
        estadoEl.className = dato.colorClass;
    }
    if (sqlEl) {
        sqlEl.innerHTML = `<code>${dato.sql}</code>`;
    }
    ["oltp", "etl", "dw", "kpi"].forEach((k) => {
        const btn = contenedor.querySelector(`#btn-uma-bi-${k}`);
        if (!btn) return;
        btn.className = `px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            k === paso ? "bg-purple-700 text-white" : "bg-slate-100 text-slate-800 hover:bg-purple-50"
        }`;
    });
}

function activar(contenedor) {
    contenedor.querySelectorAll("[data-bi-step]").forEach((boton) => {
        boton.addEventListener("click", () => cambiarPasoBiUma(contenedor, boton.dataset.biStep));
    });
}

export default capsulaInteligenciaDeNegocios;