export default {
  id: 47,
  idOriginalReferencia: 23,
  vista: "redisenada",
  titulo: "Ley de Coulomb y Campo Eléctrico en Sistemas Discretos",
  area: "Matemáticas y ciencias básicas",
  subarea: "Electricidad y Magnetismo",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Electricidad y Magnetismo",
    "Física",
    "Electrostática",
    "Ley de Coulomb"
  ],
  competenciaTemaCentral: "Electricidad y Magnetismo / Interacción electrostática, Ley de Coulomb y principio de superposición",
  objetivoAprendizaje: "Calcular la magnitud de la fuerza electrostática entre cargas puntuales y determinar el campo eléctrico resultante aplicando el principio de superposición en un lapso de 10 minutos.",
  explicacion: "La electrostática estudia las interacciones entre cargas eléctricas en reposo, fundamento físico de capacitores, semiconductores y pantallas táctiles. Se rige por dos principios: 1. Ley de Coulomb: La fuerza F = k·|q₁·q₂|/r² es directamente proporcional al producto de las cargas e inversamente proporcional al cuadrado de la distancia que las separa. 2. Campo Eléctrico y Superposición: El campo E = F/q₀ en un punto es la suma vectorial de los campos individuales generados por cada carga.",
  tipoRecursoVisual: "Video Breve YouTube",
  urlVideo: "https://youtu.be/rAUF5E0COMY?si=BWns8i9PMEOYyx4W",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 space-y-4">
  <div class="text-center">
    <i class="fas fa-bolt text-4xl text-amber-600 mb-2"></i>
    <h4 class="font-bold text-slate-800 text-base">Ley de Coulomb y Campo Eléctrico</h4>
    <p class="font-serif text-lg font-bold text-vino-900 my-2">F = k · |q₁ · q₂| / r² &nbsp;&nbsp;|&nbsp;&nbsp; E = F / q₀</p>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700">
    <div class="bg-white p-3 rounded-lg border border-amber-200">
      <strong class="text-vino-800 block mb-1">Constante k</strong>
      8.99 × 10⁹ N·m²/C² en el vacío.
    </div>
    <div class="bg-white p-3 rounded-lg border border-amber-200">
      <strong class="text-vino-800 block mb-1">Principio de Superposición</strong>
      El campo total es la suma vectorial de los campos individuales: E<sub>total</sub> = Σ E<sub>i</sub>.
    </div>
    <div class="bg-white p-3 rounded-lg border border-amber-200">
      <strong class="text-vino-800 block mb-1">Aplicación en TIC</strong>
      Fundamento de capacitores, pantallas táctiles capacitivas y aislamiento electromagnético.
    </div>
  </div>
</div>`,
  ejercicioPregunta: "Si la distancia (r) entre dos cargas puntuales se duplica, ¿qué ocurre con la magnitud de la fuerza eléctrica entre ellas?",
  opciones: [
    "Se reduce a la mitad",
    "Se reduce a la cuarta parte",
    "Se duplica",
    "Permanece constante"
  ],
  respuestaCorrecta: 1,
  quiz: [
    {
      pregunta: "Si la distancia (r) entre dos cargas puntuales se duplica, ¿qué ocurre con la magnitud de la fuerza eléctrica entre ellas?",
      opciones: [
        "Se reduce a la mitad",
        "Se reduce a la cuarta parte",
        "Se duplica",
        "Permanece constante"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál es la unidad de medida de la intensidad del campo eléctrico (E) en el Sistema Internacional?",
      opciones: [
        "Newton por Coulomb (N/C)",
        "Tesla (T)",
        "Weber (Wb)",
        "Faradio (F)"
      ],
      respuestaCorrecta: 0
    },
    {
      pregunta: "¿Hacia dónde apuntan las líneas de campo eléctrico generadas por una carga puntual positiva aislada?",
      opciones: [
        "Radialmente hacia afuera de la carga",
        "Radialmente hacia adentro de la carga",
        "En círculos concéntricos alrededor de la carga",
        "Paralelas a la superficie terrestre"
      ],
      respuestaCorrecta: 0
    },
    {
      pregunta: "¿Cómo se obtiene el campo eléctrico resultante en un punto cuando existen múltiples cargas discretas?",
      opciones: [
        "Sumando escalarmente todas las magnitudes sin importar su dirección",
        "Aplicando el principio de superposición (suma vectorial de cada campo)",
        "Multiplicando las cargas entre sí",
        "Tomando únicamente el campo de la carga más cercana"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "De acuerdo con la Ley de Coulomb, si dos cargas puntuales tienen signos opuestos (+ y -), ¿cómo es la fuerza entre ellas?",
      opciones: [
        "De repulsión",
        "De atracción",
        "Nula",
        "Perpendicular a la línea que las une"
      ],
      respuestaCorrecta: 1
    }
  ]
};
