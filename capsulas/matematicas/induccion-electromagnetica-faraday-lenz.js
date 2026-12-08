export default {
  id: 48,
  idOriginalReferencia: 24,
  vista: "redisenada",
  titulo: "Inducción Electromagnética: Ley de Faraday y Ley de Lenz",
  area: "Matemáticas y ciencias básicas",
  subarea: "Electricidad y Magnetismo",
  duracion: "12 min",
  nivel: "Avanzado",
  formato: "Video",
  tags: [
    "Electricidad y Magnetismo",
    "Inducción",
    "Faraday",
    "Lenz",
    "Telecomunicaciones"
  ],
  competenciaTemaCentral: "Electricidad y Magnetismo / Flujo magnético, inducción de fem (Faraday) y sentido de oposición (Lenz)",
  objetivoAprendizaje: "Analizar la generación de fuerza electromotriz inducida por variación del flujo magnético y determinar el sentido de la corriente inducida mediante la Ley de Lenz en un lapso de 12 minutos.",
  explicacion: "La inducción electromagnética explica cómo campos magnéticos variables generan corriente eléctrica en conductores, principio de transformadores, fuentes conmutadas y etiquetas RFID/NFC: 1. Ley de Faraday: La fuerza electromotriz inducida es proporcional a la rapidez de cambio del flujo magnético ε = -N·(dΦB/dt). 2. Ley de Lenz: El signo negativo indica que la corriente inducida crea un campo magnético que se opone a la variación del flujo externo que la produjo.",
  tipoRecursoVisual: "Video Breve YouTube",
  urlVideo: "https://youtu.be/zVzWm1f9JD4?si=fMswtrC-L9bHJ1Hs",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 text-center space-y-3">
  <i class="fas fa-magnet text-5xl text-vino-800 mb-2"></i>
  <h4 class="font-bold text-slate-800 text-base">Ecuación de Faraday-Lenz</h4>
  <p class="font-serif text-lg font-bold text-vino-900">ε = -N · (dΦ<sub>B</sub> / dt)</p>
  <p class="text-xs text-slate-700 max-w-xl mx-auto">
    El signo negativo representa la <strong>Ley de Lenz</strong>: la corriente inducida genera un campo magnético que se opone a la variación del flujo magnético externo. Es el principio detrás de transformadores, fuentes conmutadas y antenas RFID/NFC.
  </p>
</div>`,
  ejercicioPregunta: "¿Qué indica el signo negativo en la ecuación de la Ley de Faraday (ε = -dΦB/dt)?",
  opciones: [
    "Que la corriente inducida siempre fluye en sentido horario",
    "Que la fem inducida se opone al cambio del flujo magnético que la produce (Ley de Lenz)",
    "Que el campo magnético disminuye exponencialmente",
    "Que no existe pérdida de energía por efecto Joule"
  ],
  respuestaCorrecta: 1,
  quiz: [
    {
      pregunta: "¿Qué indica el signo negativo en la ecuación de la Ley de Faraday (ε = -dΦB/dt)?",
      opciones: [
        "Que la corriente inducida siempre fluye en sentido horario",
        "Que la fem inducida se opone al cambio del flujo magnético que la produce (Ley de Lenz)",
        "Que el campo magnético disminuye exponencialmente",
        "Que no existe pérdida de energía por efecto Joule"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué ocurre en una espira conductora cerrada si el flujo magnético que la atraviesa permanece completamente constante en el tiempo?",
      opciones: [
        "Se induce una corriente máxima",
        "No se induce fuerza electromotriz (ε = 0)",
        "Se invierte la polaridad magnética",
        "Aumenta la resistencia eléctrica"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál es la unidad de medida del flujo magnético ΦB en el Sistema Internacional?",
      opciones: [
        "Weber (Wb)",
        "Faradio (F)",
        "Ohmio (Ω)",
        "Coulomb (C)"
      ],
      respuestaCorrecta: 0
    },
    {
      pregunta: "En una bobina de N espiras, ¿cómo afecta duplicar la rapidez con la que varía el flujo magnético a la fem inducida?",
      opciones: [
        "La fem inducida se reduce a la mitad",
        "La fem inducida se duplica",
        "La fem inducida permanece igual",
        "La fem inducida se anula"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál de los siguientes dispositivos de TIC y electrónica opera directamente bajo el principio de inducción electromagnética?",
      opciones: [
        "Una resistencia de carbón fija",
        "Un transformador eléctrico y las antenas RFID/NFC",
        "Un diodo LED indicador",
        "Una batería alcalina en reposo"
      ],
      respuestaCorrecta: 1
    }
  ]
};
