export default {
  id: 44,
  idOriginalReferencia: 20,
  vista: "redisenada",
  titulo: "Distribución Normal, Media y Desviación Estándar",
  area: "Matemáticas y ciencias básicas",
  subarea: "Probabilidad y Estadística",
  duracion: "9 min",
  nivel: "Básico",
  formato: "Video",
  tags: [
    "Probabilidad y Estadística",
    "Distribución Normal",
    "Desviación Estándar",
    "Analítica"
  ],
  competenciaTemaCentral: "Probabilidad y Estadística / Distribución normal N(μ, σ²), estandarización Z y regla empírica",
  objetivoAprendizaje: "Interpretar los parámetros de media y desviación estándar en una distribución normal, estandarizar puntuaciones Z y aplicar la regla empírica en un lapso de 9 minutos.",
  explicacion: "La distribución normal o campana de Gauss modela fenómenos continuos simétricos alrededor de su media μ, con dispersión controlada por la desviación estándar σ. Su análisis se apoya en dos herramientas: 1. Estandarización Z = (X - μ) / σ: Convierte cualquier variable normal a una normal estándar N(0, 1). 2. Regla Empírica (68-95-99.7): Permite identificar valores atípicos (outliers) en métricas de latencia de red o tiempos de respuesta de servidores.",
  tipoRecursoVisual: "Video Breve YouTube",
  urlVideo: "https://youtu.be/NGfFT29rNbs?si=lX4hALQNTVItNPnT",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 space-y-3 text-center">
  <i class="fas fa-bell-concierge text-4xl text-vino-800 mb-2"></i>
  <h4 class="font-bold text-slate-800 text-base">Regla Empírica en N(μ, σ²)</h4>
  <p class="font-mono text-sm font-bold text-vino-900">Z = (X - μ) / σ</p>
  <div class="grid grid-cols-3 gap-2 text-xs text-slate-700 max-w-lg mx-auto">
    <div class="bg-white p-2.5 rounded-lg border border-amber-200"><strong>μ ± 1σ</strong><br>68.2% de datos</div>
    <div class="bg-white p-2.5 rounded-lg border border-amber-200"><strong>μ ± 2σ</strong><br>95.4% de datos</div>
    <div class="bg-white p-2.5 rounded-lg border border-amber-200"><strong>μ ± 3σ</strong><br>99.7% de datos</div>
  </div>
</div>`,
  ejercicioPregunta: "En una distribución normal estándar, ¿qué porcentaje aproximado de los datos se encuentra dentro de ±2 desviaciones estándar respecto a la media?",
  opciones: [
    "68%",
    "95%",
    "50%",
    "99.7%"
  ],
  respuestaCorrecta: 1,
  quiz: [
    {
      pregunta: "En una distribución normal estándar, ¿qué porcentaje aproximado de los datos se encuentra dentro de ±2 desviaciones estándar respecto a la media?",
      opciones: [
        "68%",
        "95%",
        "50%",
        "99.7%"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué valores tienen la media (μ) y la desviación estándar (σ) en una distribución normal estándar Z?",
      opciones: [
        "μ = 1, σ = 0",
        "μ = 0, σ = 1",
        "μ = 0, σ = 0",
        "μ = 1, σ = 1"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál es el área total bajo la curva de densidad de cualquier distribución normal?",
      opciones: [
        "0.5",
        "1.0",
        "100",
        "Depende de la desviación estándar σ"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "Si un dato X coincide exactamente con la media μ de una distribución normal, ¿cuál es su puntuación estandarizada Z?",
      opciones: [
        "Z = 1",
        "Z = 0",
        "Z = -1",
        "Z = μ"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "De acuerdo con la regla empírica, ¿qué porcentaje aproximado de los datos cae dentro de ±3 desviaciones estándar (μ ± 3σ)?",
      opciones: [
        "68.2%",
        "95.4%",
        "99.7%",
        "50.0%"
      ],
      respuestaCorrecta: 2
    }
  ]
};
