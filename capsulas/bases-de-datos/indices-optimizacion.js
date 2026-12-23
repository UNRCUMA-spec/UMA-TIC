const capsulaindicesoptimizacion = {
    activar,
    orden: 206,
    titulo: "Velocidad a escala: Índices, Planes de Ejecución y Optimización SQL",
    imagenPortada: "assets/visuales/bases-de-datos/indices-optimizacion.png",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Diagrama de árbol B-Tree apuntando a registros de tabla y planes de ejecución SQL con EXPLAIN.",
    urlAbrir: "capsulas/bases-de-datos/indices-optimizacion/indices-optimizacion.html",
    area: "Datos, sistemas de información e inteligencia artificial",
    asignatura: "Bases de Datos",
    resumenCorto: "Aprende cómo funcionan los índices B-Tree y Hash, cómo leer planes con EXPLAIN y cómo evitar consultas no sargables en SQL.",
    objetivo: "Comprender el funcionamiento de los índices, los planes de ejecución y las buenas prácticas para optimizar consultas SQL en grandes volúmenes de datos.",
    duracion: "10 min",
    nivel: "Intermedio / Avanzado",
    formato: "Simulador EXPLAIN y ejercicios interactivos",
    tags: ["Bases de Datos", "Índices SQL", "B-Tree", "EXPLAIN", "Optimización de Consultas"],
    explicacion: "Los índices permiten localizar registros sin recorrer toda la tabla (Full Table Scan). Elegir bien entre B-Tree, Hash, índices compuestos o cubrientes y escribir consultas sargables mejora drásticamente el rendimiento en lecturas sin descuidar el costo en escrituras.",
    recursoHtml: `<div id="unidad-uma-indices" class="bg-gradient-to-br from-purple-50 via-slate-50 to-rose-50/40 p-5 sm:p-6 rounded-2xl border-2 border-purple-200 space-y-6 text-slate-800 shadow-inner">
        <div class="bg-white p-4 sm:p-5 rounded-xl border-l-4 border-purple-700 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-bold uppercase tracking-wider bg-purple-100 text-purple-900 px-2.5 py-0.5 rounded-full">
                    1. Índices y Optimización SQL
                </span>
                <span class="text-[11px] font-semibold text-slate-500">Bases de Datos • 10 min</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Un índice ordena referencias hacia las filas para evitar lecturas secuenciales completas. Los árboles <strong>B-Tree</strong> cubren igualdad, rangos y ordenamientos, mientras que las consultas <strong>sargables</strong> evitan funciones sobre la columna filtrada en <code>WHERE</code>.
            </p>
        </div>

        <div class="bg-white p-4 sm:p-5 rounded-xl border border-purple-200 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <h4 class="font-bold text-slate-900 text-sm sm:text-base">2. Simulador Rápido de Plan de Ejecución</h4>
                <div class="flex flex-wrap gap-1.5">
                    <button type="button" data-plan-step="scan" id="btn-uma-plan-scan" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-purple-700 text-white transition">Full Scan</button>
                    <button type="button" data-plan-step="index" id="btn-uma-plan-index" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 transition">Index Scan</button>
                    <button type="button" data-plan-step="func" id="btn-uma-plan-func" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 transition">Función en WHERE</button>
                </div>
            </div>
            <div id="visor-uma-plan-estado" class="text-xs font-bold text-purple-800">SEQUENTIAL SCAN: 1,000,000 filas leídas (~420.5 ms).</div>
            <pre id="visor-uma-plan-sql" class="bg-slate-900 text-purple-200 p-3 rounded-xl font-mono text-xs overflow-x-auto"><code>SELECT Nombre, Promedio FROM Historial_Academico WHERE Correo = 'ana.lopez@unrc.edu.mx';</code></pre>
        </div>
    </div>`,
    ejercicioPregunta: "¿Qué sucede cuando aplicas una función como LOWER(Correo) directamente sobre una columna indexada en la cláusula WHERE?",
    opciones: [
        "Puede impedir que el optimizador use el índice ordenado de forma directa",
        "Convierte automáticamente la tabla en un índice Hash",
        "Elimina la necesidad de tener llave primaria"
    ],
    respuestaCorrecta: 0,
    retroalimentacionCorrecta: "¡Correcto! Transformar la columna con una función suele romper la búsqueda directa sobre el índice ordenado.",
    retroalimentacionIncorrecta: "Revisa el concepto de sargabilidad: aplicar funciones sobre la columna en WHERE suele impedir aprovechar el índice directamente."
};

const planesUma = {
    scan: {
        estado: "SEQUENTIAL SCAN: 1,000,000 filas leídas (~420.5 ms).",
        colorClass: "text-xs font-bold text-rose-700",
        sql: "SELECT Nombre, Promedio FROM Historial_Academico WHERE Correo = 'ana.lopez@unrc.edu.mx';"
    },
    index: {
        estado: "INDEX SCAN (B-Tree): ~1 fila examinada (~0.18 ms).",
        colorClass: "text-xs font-bold text-emerald-700",
        sql: "CREATE INDEX idx_correo ON Historial_Academico(Correo);\nSELECT Nombre, Promedio FROM Historial_Academico WHERE Correo = 'ana.lopez@unrc.edu.mx';"
    },
    func: {
        estado: "NO SARGABLE: LOWER(Correo) impide el uso directo del índice B-Tree.",
        colorClass: "text-xs font-bold text-amber-700",
        sql: "SELECT Nombre, Promedio FROM Historial_Academico WHERE LOWER(Correo) = 'ana.lopez@unrc.edu.mx';"
    }
};

function cambiarPlanUma(contenedor, paso) {
    const dato = planesUma[paso] || planesUma.scan;
    const estadoEl = contenedor.querySelector("#visor-uma-plan-estado");
    const sqlEl = contenedor.querySelector("#visor-uma-plan-sql");

    if (estadoEl) {
        estadoEl.textContent = dato.estado;
        estadoEl.className = dato.colorClass;
    }
    if (sqlEl) {
        sqlEl.innerHTML = `<code>${dato.sql}</code>`;
    }
    ["scan", "index", "func"].forEach((k) => {
        const btn = contenedor.querySelector(`#btn-uma-plan-${k}`);
        if (!btn) return;
        btn.className = `px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            k === paso ? "bg-purple-700 text-white" : "bg-slate-100 text-slate-800 hover:bg-purple-50"
        }`;
    });
}

function activar(contenedor) {
    contenedor.querySelectorAll("[data-plan-step]").forEach((boton) => {
        boton.addEventListener("click", () => cambiarPlanUma(contenedor, boton.dataset.planStep));
    });
}

export default capsulaindicesoptimizacion;