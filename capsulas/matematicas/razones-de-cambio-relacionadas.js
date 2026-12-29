export default {
  vista: "redisenada",
  titulo: "Tasas de Variación y Razones de Cambio Relacionadas",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Diferencial",
  duracion: "10 min",
  nivel: "Avanzado",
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
    "Razones Relacionadas",
    "Derivación Implícita",
    "Modelado",
    "Tasas de Cambio"
  ],
  competenciaTemaCentral: "Cálculo Diferencial / Modelado de variables acopladas respecto al tiempo mediante derivación implícita",
  objetivoAprendizaje: "Plantear relaciones geométricas o físicas entre variables dependientes del tiempo y calcular razones de cambio mediante derivación respecto a t en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      En problemas de <strong class="text-fuchsia-800">razones de cambio relacionadas</strong>, dos o más magnitudes varían con respecto al tiempo <code>t</code> y están ligadas por una ecuación (área, volumen, semejanza o Pitágoras).
    </p>
    <p>
      Derivar implícitamente ambos lados respecto a <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">dt</span> conecta directamente sus tasas de cambio instantáneas.
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "qRuoOornRNY",
  videoTitulo: "𝐋𝐚 𝐆𝐔Í𝐀 𝑫𝑬𝑭𝑰𝑵𝑰𝑻𝑰𝑽𝑨 𝐃𝐞 𝐋Í𝐌𝐈𝐓𝐄𝐒: 𝐃𝐞 𝟎 𝐀 𝑬𝑿𝑷𝑬𝑹𝑻𝑶",
  urlVideo: "https://www.youtube.com/embed/qRuoOornRNY",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · dA/dt · dV/dt · Regla de la Cadena en t</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Tasas de Variación y Razones de Cambio Relacionadas
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Traduce enunciados dinámicos en ecuaciones vinculadas y deriva respecto al tiempo para hallar tasas instantáneas.
    </p>
  </div>

  <div class="mt-2 max-w-2xl mx-auto">
    <div class="relative w-full overflow-hidden rounded-xl border-2 border-violet-300 shadow-sm" style="padding-top: 56.25%;">
      <iframe
        src="https://www.youtube.com/embed/qRuoOornRNY"
        title="𝐋𝐚 𝐆𝐔Í𝐀 𝑫𝑬𝑭𝑰𝑵𝑰𝑻𝑰𝑽𝑨 𝐃𝐞 𝐋Í𝐌𝐈𝐓𝐄𝐒: 𝐃𝐞 𝟎 𝐀 𝑬𝑿𝑷𝑬𝑹𝑻𝑶"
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
          Ecuación de Vínculo y Derivación en t
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <p>Si el área de un círculo es <code>A = πr²</code>, derivando respecto a <code>t</code> se obtiene <code>dA/dt = 2πr · (dr/dt)</code>.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Sustitución Tras Derivar
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>Nunca sustituyas valores instantáneos variables antes de derivar respecto a <code>t</code>; sustitúyelos una vez obtenida la relación entre derivadas.</p>
      </div>
    </details>
  </div>
</div>`,
  ejercicioPregunta: "Si el radio r de un círculo crece a razón dr/dt, ¿cómo se expresa dA/dt mediante derivación respecto a t?",
  opciones: [
    "dA/dt = 2πr · (dr/dt)",
    "dA/dt = πr²",
    "dA/dt = 2π · (dr/dt)",
    "dA/dt = π · (dr/dt)²"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "pregunta": "Si el radio r de un círculo crece a razón dr/dt, ¿cómo se expresa dA/dt mediante derivación respecto a t?",
      "opciones": [
        "dA/dt = 2πr · (dr/dt)",
        "dA/dt = πr²",
        "dA/dt = 2π · (dr/dt)",
        "dA/dt = π · (dr/dt)²"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Por qué no deben sustituirse valores instantáneos de variables antes de derivar respecto a t?",
      "opciones": [
        "Porque fijaría una constante y anularía su tasa de cambio",
        "Porque siempre da cero",
        "Porque cambia el sistema de unidades",
        "Porque invalida la regla del producto"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si un volumen crece con el tiempo, ¿qué signo tiene dV/dt?",
      "opciones": [
        "Positivo",
        "Negativo",
        "Nulo",
        "Imaginario"
      ],
      "respuestaCorrecta": 0
    }
  ],
  quiz: [
    {
      "pregunta": "Si el radio r de un círculo crece a razón dr/dt, ¿cómo se expresa dA/dt mediante derivación respecto a t?",
      "opciones": [
        "dA/dt = 2πr · (dr/dt)",
        "dA/dt = πr²",
        "dA/dt = 2π · (dr/dt)",
        "dA/dt = π · (dr/dt)²"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Por qué no deben sustituirse valores instantáneos de variables antes de derivar respecto a t?",
      "opciones": [
        "Porque fijaría una constante y anularía su tasa de cambio",
        "Porque siempre da cero",
        "Porque cambia el sistema de unidades",
        "Porque invalida la regla del producto"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si un volumen crece con el tiempo, ¿qué signo tiene dV/dt?",
      "opciones": [
        "Positivo",
        "Negativo",
        "Nulo",
        "Imaginario"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "Para un cubo de lado x, dV/dt es igual a:",
      "opciones": [
        "A) 3x² · (dx/dt)",
        "B) x³ · (dx/dt)",
        "C) 6x · (dx/dt)"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué regla se aplica al derivar f(g(t)) respecto a t?",
      "opciones": [
        "A) Regla de la cadena",
        "B) Regla de L'Hôpital",
        "C) Integración por partes"
      ],
      "respuestaCorrecta": 0
    }
  ],
  retoPractico: {
    "tipo": "ordenar",
    "titulo": "Ordena los pasos para resolver un problema de razones relacionadas",
    "instrucciones": "Ordena el método para resolver tasas de cambio vinculadas.",
    "items": [
      {
        "id": "t3",
        "texto": "Derivar ambos lados de la ecuación respecto a t y despejar la tasa buscada."
      },
      {
        "id": "t1",
        "texto": "Identificar las variables que dependen del tiempo y la razón de cambio que se pide."
      },
      {
        "id": "t2",
        "texto": "Plantear la ecuación geométrica o física que relaciona las variables."
      }
    ],
    "respuestaCorrecta": [
      "t1",
      "t2",
      "t3"
    ]
  }
};
