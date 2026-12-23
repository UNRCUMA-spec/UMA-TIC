export default {
  vista: "redisenada",
  titulo: "Segunda Derivada, Concavidad y Puntos de Inflexión",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Diferencial",
  duracion: "9 min",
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
    "Cálculo Diferencial",
    "Segunda Derivada",
    "Concavidad",
    "Puntos de Inflexión",
    "Curvas"
  ],
  competenciaTemaCentral: "Cálculo Diferencial / Criterio de la segunda derivada, concavidad y puntos de inflexión",
  objetivoAprendizaje: "Determinar la concavidad de una curva y localizar puntos de inflexión usando la segunda derivada en un lapso de 9 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      Mientras la primera derivada indica si una función crece o decrece, la <strong class="text-fuchsia-800">segunda derivada f''(x)</strong> describe cómo cambia esa pendiente y define la <strong class="text-violet-800">concavidad</strong>.
    </p>
    <p>
      Los cambios de concavidad marcan los <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">puntos de inflexión</span>, clave para analizar curvas de crecimiento y aceleración.
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "ZEAPl6VN4JU",
  videoTitulo: "Continuidad de una función | Ejemplo 1",
  urlVideo: "https://www.youtube.com/embed/ZEAPl6VN4JU",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · f''(x) > 0 · f''(x) < 0 · Inflexión</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Segunda Derivada, Concavidad y Puntos de Inflexión
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Interpreta el signo de f''(x) para clasificar concavidades hacia arriba o hacia abajo y puntos críticos.
    </p>
  </div>

  <div class="mt-2 max-w-2xl mx-auto">
    <div class="relative w-full overflow-hidden rounded-xl border-2 border-violet-300 shadow-sm" style="padding-top: 56.25%;">
      <iframe
        src="https://www.youtube.com/embed/ZEAPl6VN4JU"
        title="Continuidad de una función | Ejemplo 1"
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
          Signo de f''(x) y Concavidad
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <p>Si <code>f''(x) &gt; 0</code> en un intervalo, la curva es cóncava hacia arriba; si <code>f''(x) &lt; 0</code>, es cóncava hacia abajo.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Puntos de Inflexión
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>Ocurren en puntos del dominio donde la gráfica cambia de concavidad (por ejemplo, de cóncava hacia arriba a cóncava hacia abajo).</p>
      </div>
    </details>
  </div>
</div>`,
  ejercicioPregunta: "Si en un punto crítico x₀ se cumple f'(x₀) = 0 y f''(x₀) > 0, ¿qué tipo de extremo local hay en x₀?",
  opciones: [
    "Un mínimo local",
    "Un máximo local",
    "Una asíntota vertical",
    "Un punto de discontinuidad"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "pregunta": "Si en un punto crítico x₀ se cumple f'(x₀) = 0 y f''(x₀) > 0, ¿qué tipo de extremo local hay en x₀?",
      "opciones": [
        "Un mínimo local",
        "Un máximo local",
        "Una asíntota vertical",
        "Un punto de discontinuidad"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué caracteriza a un punto de inflexión de una función continua?",
      "opciones": [
        "Un cambio en el sentido de concavidad de la curva",
        "Que la función valga cero",
        "Que no exista la primera derivada",
        "Una asíntota horizontal"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si f''(x) < 0 en un intervalo, la gráfica es:",
      "opciones": [
        "Cóncava hacia abajo",
        "Cóncava hacia arriba",
        "Constante",
        "Discontinua"
      ],
      "respuestaCorrecta": 0
    }
  ],
  quiz: [
    {
      "pregunta": "Si en un punto crítico x₀ se cumple f'(x₀) = 0 y f''(x₀) > 0, ¿qué tipo de extremo local hay en x₀?",
      "opciones": [
        "Un mínimo local",
        "Un máximo local",
        "Una asíntota vertical",
        "Un punto de discontinuidad"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué caracteriza a un punto de inflexión de una función continua?",
      "opciones": [
        "Un cambio en el sentido de concavidad de la curva",
        "Que la función valga cero",
        "Que no exista la primera derivada",
        "Una asíntota horizontal"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si f''(x) < 0 en un intervalo, la gráfica es:",
      "opciones": [
        "Cóncava hacia abajo",
        "Cóncava hacia arriba",
        "Constante",
        "Discontinua"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "La segunda derivada de f(x) = x³ es:",
      "opciones": [
        "A) 6x",
        "B) 3x²",
        "C) 6"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si f'(x₀) = 0 y f''(x₀) < 0, hay:",
      "opciones": [
        "A) Máximo local",
        "B) Mínimo local",
        "C) Raíz doble"
      ],
      "respuestaCorrecta": 0
    }
  ],
  retoPractico: {
    "tipo": "ordenar",
    "titulo": "Ordena los pasos para analizar concavidad e inflexión",
    "instrucciones": "Ordena el procedimiento usando la segunda derivada.",
    "items": [
      {
        "id": "d3",
        "texto": "Evaluar el signo de f''(x) en cada intervalo para determinar concavidad y puntos de inflexión."
      },
      {
        "id": "d1",
        "texto": "Calcular la primera derivada f'(x) y posteriormente la segunda derivada f''(x)."
      },
      {
        "id": "d2",
        "texto": "Hallar los valores donde f''(x) = 0 o no está definida."
      }
    ],
    "respuestaCorrecta": [
      "d1",
      "d2",
      "d3"
    ]
  }
};
