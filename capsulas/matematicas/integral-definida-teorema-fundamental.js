export default {
  id: 39,
  idOriginalReferencia: 15,
  vista: "redisenada",
  titulo: "La Integral Definida y el Teorema Fundamental del Cálculo",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Integral",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Cálculo Integral",
    "Teorema Fundamental",
    "Área bajo la curva",
    "Matemáticas"
  ],
  competenciaTemaCentral: "Cálculo Integral / Integral definida, Regla de Barrow y acumulación de magnitudes",
  objetivoAprendizaje: "Relacionar la antiderivada con el cálculo exacto del área bajo una curva mediante el Teorema Fundamental del Cálculo para determinar cantidades acumuladas en un lapso de 10 minutos.",
  explicacion: "La integral definida permite calcular el efecto acumulado de una tasa de cambio continua en un intervalo [a, b]. Se basa en dos conceptos esenciales: 1. Suma de Riemann e Integral Definida: Representa el área neta bajo la curva f(x) entre los límites a y b. 2. Segundo Teorema Fundamental del Cálculo (Regla de Barrow): Establece que si F(x) es una primitiva de f(x) tal que F'(x) = f(x), entonces la integral definida se evalúa exactamente mediante la diferencia F(b) - F(a).",
  tipoRecursoVisual: "Video Breve YouTube",
  urlVideo: "https://youtu.be/crzLWjZaJV4?si=IaFXGdJg9Q-1kQsA",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 text-center space-y-3">
  <i class="fas fa-chart-area text-5xl text-amber-700 mb-2"></i>
  <h4 class="font-bold text-slate-800 text-base">Segundo Teorema Fundamental del Cálculo</h4>
  <p class="font-serif text-lg font-bold text-vino-900">∫<sub>a</sub><sup>b</sup> f(x) dx = F(b) - F(a)</p>
  <p class="text-xs text-slate-700 max-w-xl mx-auto">
    Donde <strong>F'(x) = f(x)</strong> en todo el intervalo cerrado [a, b]. Permite evaluar sumas infinitas de Riemann de manera exacta mediante primitivas.
  </p>
</div>`,
  ejercicioPregunta: "Si f(t) representa la velocidad instantánea de descarga (en MB/s) en función del tiempo t, ¿qué representa la integral definida de f(t) desde t = 0 hasta t = 10?",
  opciones: [
    "La aceleración máxima de la red",
    "El total de megabytes (MB) descargados en esos 10 segundos",
    "El tiempo promedio de latencia",
    "La tasa de pérdida de paquetes"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      pregunta: "Si f(t) representa la velocidad instantánea de descarga (en MB/s) en función del tiempo t, ¿qué representa la integral definida de f(t) desde t = 0 hasta t = 10?",
      opciones: [
        "La aceleración máxima de la red",
        "El total de megabytes (MB) descargados en esos 10 segundos",
        "El tiempo promedio de latencia",
        "La tasa de pérdida de paquetes"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál es el valor de la integral definida ∫ₐᵃ f(x) dx cuando los límites de integración inferior y superior son iguales?",
      opciones: [
        "1",
        "0",
        "f(a)",
        "2f(a)"
      ],
      respuestaCorrecta: 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      pregunta: "Si f(t) es la velocidad de descarga en MB/s, ¿qué representa su integral de t=0 a t=10?",
      opciones: [
        "A) La aceleración de la red",
        "B) El total de megabytes descargados",
        "C) La latencia promedio"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "Según la Regla de Barrow, ¿a qué equivale ∫ₐᵇ f(x)dx si F'(x) = f(x)?",
      opciones: [
        "A) F(a) + F(b)",
        "B) F(b) - F(a)",
        "C) f(b) - f(a)"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál es el valor de la integral definida ∫ₐᵃ f(x)dx cuando los límites inferior y superior son iguales?",
      opciones: [
        "A) 1",
        "B) 0",
        "C) f(a)"
      ],
      respuestaCorrecta: 1
    }
  ]
};
