const capsulaInteligenciaArtificialMachineLearning = {
    activar,
    orden: 401,
    titulo: "Inteligencia Artificial y Machine Learning: Paradigmas, Modelos y Gobernanza Ética",
    imagenPortada: "assets/visuales/bases-de-datos/inteligencia-artificial-machine-learning.png",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Ilustración lineal de silueta de Machine Learning con circuitos neuronales, engranes, ADN y símbolos de datos.",
    urlAbrir: "capsulas/bases-de-datos/inteligencia-artificial-machine-learning/inteligencia-artificial-machine-learning.html",
    area: "Datos, sistemas de información e inteligencia artificial",
    asignatura: "Inteligencia Artificial",
    resumenCorto: "Comprende cómo aprenden los modelos de Machine Learning, compara paradigmas supervisado, no supervisado y por refuerzo, y revisa aplicaciones y ética en IA.",
    objetivo: "Identificar las diferencias entre los paradigmas de aprendizaje automático, evaluar la importancia de los datos de prueba y reconocer criterios de gobernanza y mitigación de sesgos.",
    nivel: "Intermedio",
    duracion: "12 minutos",
    formato: "Simulador de paradigmas y ejercicios interactivos",
    tags: ["Inteligencia Artificial", "Machine Learning", "Supervisado", "No Supervisado", "Refuerzo", "Ética en IA"],
    explicacion: "El Machine Learning permite que los modelos aprendan patrones a partir de datos históricos mediante enfoques supervisados, no supervisados o por refuerzo, exigiendo validación con datos no vistos y vigilancia ética frente a sesgos.",
    recursoHtml: `<div id="unidad-uma-ml" class="bg-gradient-to-br from-purple-50 via-slate-50 to-indigo-50/40 p-5 sm:p-6 rounded-2xl border-2 border-purple-200 space-y-6 text-slate-800 shadow-inner">
        <div class="bg-white p-4 sm:p-5 rounded-xl border-l-4 border-purple-700 shadow-sm space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-bold uppercase tracking-wider bg-purple-100 text-purple-900 px-2.5 py-0.5 rounded-full">
                    1. Inteligencia Artificial y ML
                </span>
                <span class="text-[11px] font-semibold text-slate-500">Inteligencia Artificial • 12 min</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Los modelos de <strong>Machine Learning</strong> aprenden patrones desde datos usando enfoques <strong>supervisados</strong>, <strong>no supervisados</strong> o <strong>por refuerzo</strong>, y requieren evaluación objetiva y supervisión ética.
            </p>
        </div>

        <div class="bg-white p-4 sm:p-5 rounded-xl border border-purple-200 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <h4 class="font-bold text-slate-900 text-sm sm:text-base">2. Selector Rápido de Paradigma</h4>
                <div class="flex flex-wrap gap-1.5">
                    <button type="button" data-ml-paradigm="supervisado" id="btn-uma-ml-supervisado" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-purple-700 text-white transition">Supervisado</button>
                    <button type="button" data-ml-paradigm="nosupervisado" id="btn-uma-ml-nosupervisado" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 transition">No Supervisado</button>
                    <button type="button" data-ml-paradigm="refuerzo" id="btn-uma-ml-refuerzo" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 transition">Refuerzo</button>
                </div>
            </div>
            <div id="visor-uma-ml-estado" class="text-xs font-bold text-purple-800">SUPERVISADO: Aprende con pares de entrada (X) y etiqueta conocida (Y).</div>
            <pre id="visor-uma-ml-detalle" class="bg-slate-900 text-purple-200 p-3 rounded-xl font-mono text-xs overflow-x-auto"><code>Modelo: Clasificación / Regresión -> Predice categoría o valor sobre datos nuevos.</code></pre>
        </div>
    </div>`,
    ejercicioPregunta: "¿Para qué sirve separar un conjunto de prueba (test set) al entrenar un modelo de Machine Learning?",
    opciones: [
        "Para evaluar qué tan bien generaliza el modelo a datos nuevos y detectar sobreajuste",
        "Para comprimir el código fuente de la aplicación web",
        "Para reemplazar el respaldo de la base de datos"
    ],
    respuestaCorrecta: 0,
    retroalimentacionCorrecta: "¡Correcto! Probar con datos que el modelo no vio durante el entrenamiento mide su capacidad real de generalización.",
    retroalimentacionIncorrecta: "El conjunto de prueba verifica si el modelo generaliza bien a datos nuevos o si solo memorizó el entrenamiento."
};

const paradigmasMlUma = {
    supervisado: {
        estado: "SUPERVISADO: Aprende con pares de entrada (X) y etiqueta conocida (Y).",
        colorClass: "text-xs font-bold text-purple-800",
        detalle: "Modelo: Clasificación / Regresión -> Predice categoría o valor sobre datos nuevos."
    },
    nosupervisado: {
        estado: "NO SUPERVISADO: Descubre grupos o patrones sin etiquetas previas.",
        colorClass: "text-xs font-bold text-indigo-700",
        detalle: "Modelo: Clustering / Reducción dimensional -> Agrupa casos similares o detecta anomalías."
    },
    refuerzo: {
        estado: "REFUERZO: Aprende acciones mediante recompensas y penalizaciones en un entorno.",
        colorClass: "text-xs font-bold text-emerald-700",
        detalle: "Agente + Entorno -> Optimiza secuencia de decisiones a largo plazo."
    }
};

function cambiarParadigmaMlUma(contenedor, clave) {
    const dato = paradigmasMlUma[clave] || paradigmasMlUma.supervisado;
    const estadoEl = contenedor.querySelector("#visor-uma-ml-estado");
    const detalleEl = contenedor.querySelector("#visor-uma-ml-detalle");

    if (estadoEl) {
        estadoEl.textContent = dato.estado;
        estadoEl.className = dato.colorClass;
    }
    if (detalleEl) {
        detalleEl.innerHTML = `<code>${dato.detalle}</code>`;
    }
    ["supervisado", "nosupervisado", "refuerzo"].forEach((k) => {
        const btn = contenedor.querySelector(`#btn-uma-ml-${k}`);
        if (!btn) return;
        btn.className = `px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            k === clave ? "bg-purple-700 text-white" : "bg-slate-100 text-slate-800 hover:bg-purple-50"
        }`;
    });
}

function activar(contenedor) {
    contenedor.querySelectorAll("[data-ml-paradigm]").forEach((boton) => {
        boton.addEventListener("click", () => cambiarParadigmaMlUma(contenedor, boton.dataset.mlParadigm));
    });
}

export default capsulaInteligenciaArtificialMachineLearning;