export default {
  vista: "redisenada",
  titulo: "Tasas de Variación y Razones de Cambio Relacionadas",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Diferencial",
  duracion: "10 min",
  nivel: "Avanzado",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/razones-cambio-rel.jpg",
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
    "Tasas de Cambio",
    "TIC"
  ],
  competenciaTemaCentral: "Cálculo Diferencial / Modelado de variables acopladas respecto al tiempo mediante derivación implícita",
  objetivoAprendizaje: "Plantear relaciones geométricas o físicas entre variables dependientes del tiempo y calcular razones de cambio mediante derivación respecto a t en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/razones-cambio-rel.jpg"
        alt="Diagrama de razones de cambio relacionadas con tanque cónico, flujo dV/dt y variables r y h"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      En problemas de <strong class="text-fuchsia-800">razones de cambio relacionadas</strong>, dos o más magnitudes varían con respecto al tiempo <code>t</code> y están ligadas por una ecuación (área, volumen, semejanza o Pitágoras).
    </p>
    <p>
      Derivar implícitamente ambos lados respecto a <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">dt</span> conecta directamente sus tasas de cambio instantáneas. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "qRuoOornRNY",
  videoTitulo: "𝐋𝐚 𝐆𝐔Í𝐀 𝑫𝑬𝑭𝑰𝑵𝑰𝑻𝑰𝑽𝑨 𝐃𝐞 𝐋Í𝐌𝐈𝐓𝐄𝐒: 𝐃𝐞 𝟎 𝐀 𝑬𝑿𝑷𝑬𝑹𝑻𝑶",
  urlVideo: "https://www.youtube.com/embed/qRuoOornRNY",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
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

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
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
        <p>Para un cubo de lado <code>x</code> con volumen <code>V = x³</code>, derivar en <code>t</code> entrega <code>dV/dt = 3x² · (dx/dt)</code>.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Sustitución Tras Derivar y Signo de las Tasas
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">No sustituir antes de derivar:</strong> Reemplazar valores instantáneos antes de derivar fijaría una constante y anularía su derivada.</li>
          <li><strong class="text-violet-800">Signo de la razón:</strong> Magnitudes crecientes con el tiempo tienen derivada positiva (<code>&gt; 0</code>) y decrecientes, negativa (<code>&lt; 0</code>).</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Regla de la Cadena y Semejanza Geométrica
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <p>En figuras como conos o triángulos semejantes, conviene relacionar variables (como <code>r</code> y <code>h</code>) antes de derivar para expresar todo en términos de la variable de interés.</p>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="razones-cambio">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>Si el radio <code>r</code> de un círculo crece a razón <code>dr/dt</code>, ¿cómo se expresa <code>dA/dt</code> mediante derivación respecto a <code>t</code>?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Al derivar A = πr² respecto a t por regla de la cadena, dA/dt = 2πr · (dr/dt)." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">dA/dt = 2πr · (dr/dt)</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. πr² es el área, no su tasa de cambio respecto al tiempo." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">dA/dt = πr²</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. Falta multiplicar por el radio r al derivar r²." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">dA/dt = 2π · (dr/dt)</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. La tasa dr/dt aparece multiplicando de forma lineal, no al cuadrado." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">dA/dt = π · (dr/dt)²</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para resolver un problema de razones de cambio relacionadas:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="t3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Derivar ambos lados de la ecuación respecto a <code>t</code> y despejar la tasa buscada.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="t1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Identificar las variables que dependen del tiempo y la razón de cambio solicitada.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="t2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Plantear la ecuación geométrica o física que relaciona las variables.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Los valores instantáneos de variables que cambian con el tiempo deben sustituirse antes de derivar respecto a <code>t</code>.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="false" data-feedback="Incorrecto. Sustituir antes de derivar fijaría una constante y anularía su tasa de cambio." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="true" data-feedback="¡Correcto! Primero se deriva respecto a t y después se evalúan los valores instantáneos." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la fórmula o interpretación correspondiente a cada expresión:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Cubo de lado x (V = x³):</span>
          <select data-concepto="Cubo de lado x" data-ans="a" aria-label="Relacionar volumen de cubo" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">dV/dt = 3x² · (dx/dt)</option>
            <option value="b">Magnitud creciente en el tiempo</option>
            <option value="c">Derivar f(g(t)) respecto a t</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Tasa positiva (&gt; 0):</span>
          <select data-concepto="Tasa positiva" data-ans="b" aria-label="Relacionar tasa positiva" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">dV/dt = 3x² · (dx/dt)</option>
            <option value="b">Magnitud creciente en el tiempo</option>
            <option value="c">Derivar f(g(t)) respecto a t</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Regla de la cadena:</span>
          <select data-concepto="Regla de la cadena" data-ans="c" aria-label="Relacionar regla de la cadena" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">dV/dt = 3x² · (dx/dt)</option>
            <option value="b">Magnitud creciente en el tiempo</option>
            <option value="c">Derivar f(g(t)) respecto a t</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Si el área de un cuadrado es <code>A = x²</code> y en un instante <code>x = 4</code> con <code>dx/dt = 3</code>, ¿cuál es el valor numérico de <code>dA/dt = 2x · (dx/dt)</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="24" placeholder="Escribe el número..." aria-label="Valor de dA/dt" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! dA/dt = 2(4)(3) = 24." data-err="Inténtalo de nuevo (calcula 2 · 4 · 3)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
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
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] Si el radio r de un círculo crece a razón dr/dt, ¿cómo se expresa dA/dt mediante derivación respecto a t?",
      "opciones": [
        "dA/dt = 2πr · (dr/dt)",
        "dA/dt = πr²",
        "dA/dt = 2π · (dr/dt)",
        "dA/dt = π · (dr/dt)²"
      ],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para resolver un problema de razones relacionadas",
      "instrucciones": "Ordena el método para resolver tasas de cambio vinculadas.",
      "items": [
        { "id": "t3", "texto": "Derivar ambos lados de la ecuación respecto a t y despejar la tasa buscada." },
        { "id": "t1", "texto": "Identificar las variables que dependen del tiempo y la razón de cambio que se pide." },
        { "id": "t2", "texto": "Plantear la ecuación geométrica o física que relaciona las variables." }
      ],
      "respuestaCorrecta": ["t1", "t2", "t3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Los valores instantáneos de variables que cambian con el tiempo deben sustituirse antes de derivar respecto a t.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada concepto con su fórmula o significado:",
      "pares": [
        { "concepto": "Cubo de lado x", "definicion": "dV/dt = 3x² · (dx/dt)" },
        { "concepto": "Tasa positiva", "definicion": "Magnitud creciente en el tiempo" },
        { "concepto": "Regla de la cadena", "definicion": "Derivar f(g(t)) respecto a t" }
      ],
      "respuestaCorrecta": {
        "Cubo de lado x": "dV/dt = 3x² · (dx/dt)",
        "Tasa positiva": "Magnitud creciente en el tiempo",
        "Regla de la cadena": "Derivar f(g(t)) respecto a t"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] Si A = x², x = 4 y dx/dt = 3, ¿cuánto vale dA/dt?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "24"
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
    },
    {
      "pregunta": "Para un cubo de lado x, ¿a qué equivale dV/dt al derivar V = x³ respecto a t?",
      "opciones": [
        "3x² · (dx/dt)",
        "x³ · (dx/dt)",
        "6x · (dx/dt)",
        "3x · (dx/dt)²"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué regla de derivación justifica multiplicar por dx/dt al derivar x² respecto al tiempo t?",
      "opciones": [
        "Regla de la cadena",
        "Regla de L'Hôpital",
        "Teorema de Rolle",
        "Integración por partes"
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
  ]
};
