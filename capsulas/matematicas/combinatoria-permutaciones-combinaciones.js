export default {
  vista: "redisenada",
  titulo: "Combinatoria: Permutaciones, Variaciones y Combinaciones",
  area: "Matemáticas y ciencias básicas",
  subarea: "Matemáticas Discretas",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  temaColor: {
    "primario": "fuchsia",
    "secundario": "violet",
    "acento": "cyan",
    "destacado": "amber",
    "gradienteFondo": "from-fuchsia-50 via-violet-50 to-cyan-50",
    "bordePrincipal": "border-fuchsia-400"
  },
  tags: [
    "Matemáticas Discretas",
    "Combinatoria",
    "Permutaciones",
    "Combinaciones",
    "Conteo"
  ],
  competenciaTemaCentral: "Matemáticas Discretas / Técnicas de conteo, permutaciones y combinaciones",
  objetivoAprendizaje: "Elegir entre permutación y combinación según la relevancia del orden y calcular el número de configuraciones discretas en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      En <strong class="text-fuchsia-800">combinatoria</strong>, contar arreglos sin enumerarlos uno por uno es esencial para estimar complejidad, espacios de búsqueda y probabilidades discretas.
    </p>
    <p>
      La clave está en responder dos preguntas: <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">¿importa el orden?</span> y <strong class="text-cyan-800">¿se repiten elementos?</strong>.
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "DhOeAPRXGxM",
  videoTitulo: "Diferencia entre permutaciones y combinaciones #julioprofe",
  urlVideo: "https://www.youtube.com/embed/DhOeAPRXGxM",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · nPr · nCr · Orden vs Selección</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Combinatoria: Permutaciones, Variaciones y Combinaciones
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Aprende cuándo aplicar permutaciones o combinaciones en problemas de conteo discreto.
    </p>
  </div>

  <div class="mt-2 max-w-2xl mx-auto">
    <div class="relative w-full overflow-hidden rounded-xl border-2 border-violet-300 shadow-sm" style="padding-top: 56.25%;">
      <iframe
        src="https://www.youtube.com/embed/DhOeAPRXGxM"
        title="Diferencia entre permutaciones y combinaciones #julioprofe"
        class="absolute top-0 left-0 w-full h-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe>
    </div>
  </div>

  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Permutaciones (Importa el Orden)
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <p>Cambiar el orden de los elementos produce una secuencia distinta (por ejemplo, contraseñas, podios o filas). Sin repetición: <code>P(n, r) = n! / (n - r)!</code>.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Combinaciones (No Importa el Orden)
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>Importa qué elementos se eligen y no su orden (por ejemplo, comités o subconjuntos). Sin repetición: <code>C(n, r) = n! / [r! (n - r)!]</code>.</p>
      </div>
    </details>
  </div>
</div>`,
  ejercicioPregunta: "¿En qué situación conviene usar una combinación en lugar de una permutación?",
  opciones: [
    "Cuando el orden de selección no importa",
    "Cuando siempre importa el orden",
    "Cuando n es igual a cero",
    "Cuando se ordenan letras en una palabra"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "pregunta": "¿En qué situación conviene usar una combinación en lugar de una permutación?",
      "opciones": [
        "Cuando el orden de selección no importa",
        "Cuando siempre importa el orden",
        "Cuando n es igual a cero",
        "Cuando se ordenan letras en una palabra"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿De cuántas formas se pueden elegir 2 integrantes de un equipo de 5 personas sin importar el orden?",
      "opciones": [
        "10",
        "20",
        "5",
        "25"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿A qué equivale 0! (cero factorial) en combinatoria?",
      "opciones": [
        "1",
        "0",
        "Infinito",
        "No está definido"
      ],
      "respuestaCorrecta": 0
    }
  ],
  quiz: [
    {
      "pregunta": "¿En qué situación conviene usar una combinación en lugar de una permutación?",
      "opciones": [
        "Cuando el orden de selección no importa",
        "Cuando siempre importa el orden",
        "Cuando n es igual a cero",
        "Cuando se ordenan letras en una palabra"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿De cuántas formas se pueden elegir 2 integrantes de un equipo de 5 personas sin importar el orden?",
      "opciones": [
        "10",
        "20",
        "5",
        "25"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿A qué equivale 0! (cero factorial) en combinatoria?",
      "opciones": [
        "1",
        "0",
        "Infinito",
        "No está definido"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "Si importa el orden al formar códigos de 3 dígitos distintos con 4 cifras, usamos:",
      "opciones": [
        "A) Permutación / variación",
        "B) Combinación",
        "C) Unión de conjuntos"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Entre C(n, r) y P(n, r) sin repetición, ¿cuál es menor o igual?",
      "opciones": [
        "A) C(n, r)",
        "B) P(n, r)",
        "C) Son siempre iguales"
      ],
      "respuestaCorrecta": 0
    }
  ],
  retoPractico: {
    "tipo": "ordenar",
    "titulo": "Ordena los pasos para resolver un problema de conteo",
    "instrucciones": "Ordena el análisis antes de aplicar la fórmula combinatoria.",
    "items": [
      {
        "id": "p3",
        "texto": "Sustituir n y r en la fórmula correspondiente y simplificar factoriales."
      },
      {
        "id": "p1",
        "texto": "Identificar el total de elementos disponibles (n) y cuántos se eligen (r)."
      },
      {
        "id": "p2",
        "texto": "Determinar si importa el orden y si se permiten repeticiones."
      }
    ],
    "respuestaCorrecta": [
      "p1",
      "p2",
      "p3"
    ]
  }
};
