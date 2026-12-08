export default {
  id: 36,
  idOriginalReferencia: 12,
  vista: "redisenada",
  titulo: "Lógica Proposicional, Tablas de Verdad y Equivalencias",
  area: "Matemáticas y ciencias básicas",
  subarea: "Matemáticas Discretas",
  duracion: "8 min",
  nivel: "Básico",
  formato: "Video",
  tags: [
    "Matemáticas Discretas",
    "Lógica Proposicional",
    "Tablas de Verdad",
    "De Morgan"
  ],
  competenciaTemaCentral: "Matemáticas Discretas / Conectivos lógicos, tablas de verdad y Leyes de De Morgan",
  objetivoAprendizaje: "Evaluar proposiciones compuestas mediante tablas de verdad y simplificar expresiones booleanas aplicando las Leyes de De Morgan en estructuras de control de software en un lapso de 8 minutos.",
  explicacion: "La lógica proposicional formaliza el razonamiento binario utilizado en circuitos digitales y condiciones de programación (if/else). Se basa en dos principios: 1. Conectivos Lógicos: Operadores como conjunción (∧), disyunción (∨), negación (¬) y condicional (→) determinan el valor de verdad según las 2ⁿ combinaciones de n proposiciones. 2. Equivalencias y Leyes de De Morgan: Permiten negar expresiones compuestas transformando conjunciones en disyunciones negadas ¬(p ∧ q) ≡ ¬p ∨ ¬q y viceversa.",
  tipoRecursoVisual: "Video Breve YouTube",
  urlVideo: "https://youtu.be/3FyMqGM2awU?si=_rbDpd21JwMZs_Ck",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 space-y-4">
  <div class="text-center">
    <i class="fas fa-code-branch text-4xl text-amber-700 mb-2"></i>
    <h4 class="font-bold text-slate-800 text-base">Leyes de De Morgan</h4>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
    <div class="bg-white p-3 rounded-lg border border-amber-200 text-center">
      <strong class="text-vino-800 block mb-1">Negación de Conjunción</strong>
      <span class="font-mono font-bold text-sm">¬(p ∧ q) ≡ ¬p ∨ ¬q</span>
    </div>
    <div class="bg-white p-3 rounded-lg border border-amber-200 text-center">
      <strong class="text-vino-800 block mb-1">Negación de Disyunción</strong>
      <span class="font-mono font-bold text-sm">¬(p ∨ q) ≡ ¬p ∧ ¬q</span>
    </div>
  </div>
  <p class="text-xs text-slate-600 text-center">Una proposición compuesta que siempre es verdadera se denomina <strong>tautología</strong>.</p>
</div>`,
  ejercicioPregunta: "De acuerdo con las Leyes de De Morgan, ¿a qué equivale lógicamente la expresión ¬(p ∧ q)?",
  opciones: [
    "¬p ∧ ¬q",
    "¬p ∨ ¬q",
    "p ∨ q",
    "p → ¬q"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      pregunta: "De acuerdo con las Leyes de De Morgan, ¿a qué equivale lógicamente la expresión ¬(p ∧ q)?",
      opciones: [
        "¬p ∧ ¬q",
        "¬p ∨ ¬q",
        "p ∨ q",
        "p → ¬q"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuántas combinaciones (filas) contiene la tabla de verdad de una proposición compuesta con 3 variables lógicas (p, q, r)?",
      opciones: [
        "6 filas",
        "8 filas",
        "9 filas",
        "12 filas"
      ],
      respuestaCorrecta: 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      pregunta: "De acuerdo con las Leyes de De Morgan, ¿a qué equivale ¬(p ∧ q)?",
      opciones: [
        "A) ¬p ∧ ¬q",
        "B) ¬p ∨ ¬q",
        "C) p ∨ q"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuántas filas tiene la tabla de verdad de una proposición compuesta con 3 variables (p, q, r)?",
      opciones: [
        "A) 6 filas",
        "B) 8 filas (2³)",
        "C) 9 filas"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cómo se denomina una fórmula lógica que resulta verdadera para todas las combinaciones posibles?",
      opciones: [
        "A) Contradicción",
        "B) Tautología",
        "C) Contingencia"
      ],
      respuestaCorrecta: 1
    }
  ]
};
