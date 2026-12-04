export default {
    orden: 21,

   id: 3,
    titulo: "Derivadas por Definición e Interpretación Geométrica",
    area: "Matemáticas y ciencias básicas",
    subarea: "Cálculo Diferencial",
    duracion: "8 min",
    nivel: "Intermedio",
    formato: "Video",
    tags: ["Cálculo Diferencial", "Cálculo", "Funciones", "Matemáticas"],
    competenciaTemaCentral: "Cálculo Diferencial / Derivada como límite del cociente incremental y pendiente de la recta tangente",
    objetivoAprendizaje: "Identificar la definición formal de la derivada mediante el límite de Fermat, interpretar su significado geométrico como pendiente de la recta tangente y evaluar tasas de cambio instantáneas en un lapso de 8 minutos.",
    explicacion: "La derivada de una función f(x) mide la rapidez instantánea con la que cambia el valor de la función respecto a su variable independiente. El concepto fundamental se estructura en dos pilares: 1. El Cociente Incremental (Recta Secante): Mide la razón de cambio promedio entre dos puntos x y x + h mediante [f(x + h) - f(x)] / h. 2. El Paso al Límite (Recta Tangente): Cuando h tiende a cero (h → 0), la recta secante se convierte en la recta tangente a la curva en el punto x, obteniendo la derivada f'(x).",
    tipoRecursoVisual: "Video Breve YouTube",
    urlVideo: "", // [MODIFICABLE - URL VIDEO]: Pega aquí la URL del video (ej. https://www.youtube.com/watch?v=...)
    recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 text-center">
        <i class="fas fa-square-root-variable text-5xl text-amber-700 mb-3"></i>
        <h4 class="font-bold text-slate-800 text-base">Fórmula del Límite de Fermat</h4>
        <p class="font-serif text-lg font-bold text-vino-900 my-3">f'(x) = lim <sub>h → 0</sub> [f(x + h) - f(x)] / h</p>
    </div>`,
    ejercicioPregunta: "Geométricamente, ¿qué representa la derivada de una función en un punto?",
    opciones: ["El área bajo la curva", "La pendiente de la recta tangente", "El valor máximo de la función", "El eje de simetría"],
    respuestaCorrecta: 1,
    cuestionarioAutoevaluacion: [
        {
            pregunta: "Geométricamente, ¿qué representa la derivada de una función f(x) evaluada en un punto x₀?",
            opciones: ["A) El área bajo la curva en [0, x₀]", "B) La pendiente de la recta tangente en x₀", "C) El eje de simetría de la función"],
            respuestaCorrecta: 1
        },
        {
            pregunta: "En la definición f'(x) = lim (h→0) [f(x+h) - f(x)] / h, ¿qué representa geométricamente el cociente antes de aplicar el límite?",
            opciones: ["A) La pendiente de una recta secante", "B) La integral indefinida", "C) Una asíntota horizontal"],
            respuestaCorrecta: 0
        },
        {
            pregunta: "¿Cuál es la derivada de la función constante f(x) = 7?",
            opciones: ["A) 7", "B) 0", "C) 1"],
            respuestaCorrecta: 1
        }
    ]
};

