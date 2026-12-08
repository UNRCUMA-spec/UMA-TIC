export default {
  id: 43,
  idOriginalReferencia: 19,
  vista: "redisenada",
  titulo: "Teorema de Bayes y Probabilidad Condicional en Clasificación",
  area: "Matemáticas y ciencias básicas",
  subarea: "Probabilidad y Estadística",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Probabilidad y Estadística",
    "Teorema de Bayes",
    "Ciencia de Datos",
    "Filtros Spam"
  ],
  competenciaTemaCentral: "Probabilidad y Estadística / Probabilidad condicional P(A|B) y Teorema de Bayes",
  objetivoAprendizaje: "Calcular probabilidades condicionales y actualizar creencias a priori mediante el Teorema de Bayes para resolver problemas de clasificación y diagnóstico en un lapso de 10 minutos.",
  explicacion: "La probabilidad condicional mide la ocurrencia de un evento A dado que ya ocurrió otro evento B. El Teorema de Bayes conecta ambas direcciones mediante P(A|B) = [P(B|A)·P(A)] / P(B), estructurándose en tres componentes: 1. Probabilidad a Priori P(A): Estimación inicial antes de observar datos. 2. Verosimilitud P(B|A): Probabilidad de observar la evidencia bajo la hipótesis. 3. Probabilidad a Posteriori P(A|B): Probabilidad actualizada usada en filtros anti-spam y detección de anomalías.",
  tipoRecursoVisual: "https://youtu.be/gm-d5cB9Kdw?si=K0mhO_LPT6ngCT23",
  urlVideo: "https://youtube.com",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 text-center space-y-3">
  <i class="fas fa-dice text-5xl text-amber-700 mb-2"></i>
  <h4 class="font-bold text-slate-800 text-base">Fórmula del Teorema de Bayes</h4>
  <p class="font-serif text-lg font-bold text-vino-900">P(A | B) = [ P(B | A) · P(A) ] / P(B)</p>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-700 max-w-2xl mx-auto">
    <div class="bg-white p-2.5 rounded-lg border border-amber-200"><strong>P(A):</strong> Probabilidad a priori</div>
    <div class="bg-white p-2.5 rounded-lg border border-amber-200"><strong>P(B|A):</strong> Verosimilitud</div>
    <div class="bg-white p-2.5 rounded-lg border border-amber-200"><strong>P(A|B):</strong> Probabilidad a posteriori</div>
  </div>
</div>`,
  ejercicioPregunta: "Si dos eventos A y B son estadísticamente independientes, ¿a qué es igual la probabilidad condicional P(A | B)?",
  opciones: [
    "0",
    "P(A)",
    "P(B)",
    "P(A) + P(B)"
  ],
  respuestaCorrecta: 1,
  quiz: [
    {
      pregunta: "Si dos eventos A y B son estadísticamente independientes, ¿a qué es igual la probabilidad condicional P(A | B)?",
      opciones: [
        "0",
        "P(A)",
        "P(B)",
        "P(A) + P(B)"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "En la expresión del Teorema de Bayes P(A|B) = [P(B|A)·P(A)] / P(B), ¿cómo se denomina el término P(A)?",
      opciones: [
        "Probabilidad a posteriori",
        "Probabilidad a priori",
        "Verosimilitud marginal",
        "Desviación condicional"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué ocurre con la probabilidad conjunta P(A ∩ B) cuando A y B son eventos independientes?",
      opciones: [
        "P(A ∩ B) = P(A) + P(B)",
        "P(A ∩ B) = P(A) · P(B)",
        "P(A ∩ B) = P(A) / P(B)",
        "P(A ∩ B) = 0"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "En el contexto de un filtro anti-spam bayesiano, ¿qué representa P(Spam | Palabra)?",
      opciones: [
        "La probabilidad a priori de recibir cualquier correo",
        "La probabilidad a posteriori de que un correo sea spam dado que contiene cierta palabra",
        "La frecuencia total de palabras en el diccionario",
        "La probabilidad de que el servidor esté inactivo"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué condición debe cumplir el denominador P(B) para aplicar la fórmula de probabilidad condicional P(A|B)?",
      opciones: [
        "P(B) = 0",
        "P(B) > 0",
        "P(B) = 1",
        "P(B) < 0"
      ],
      respuestaCorrecta: 1
    }
  ]
};
