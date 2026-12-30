export default {
  vista: "redisenada",
  titulo: "Teorema de Bayes y Probabilidad Condicional en Clasificación",
  area: "Matemáticas y ciencias básicas",
  subarea: "Probabilidad y Estadística",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/teorema-bayes.jpg",
  temaColor: {
    primario: "fuchsia",
    secundario: "violet",
    acento: "cyan",
    destacado: "amber",
    gradienteFondo: "from-fuchsia-50 via-violet-50 to-cyan-50",
    bordePrincipal: "border-fuchsia-400"
  },
  tags: [
    "Probabilidad y Estadística",
    "Teorema de Bayes",
    "Ciencia de Datos",
    "Filtros Spam",
    "Árbol de Probabilidad",
    "TIC"
  ],
  competenciaTemaCentral: "Probabilidad y Estadística / Probabilidad condicional P(A|B) y Teorema de Bayes",
  objetivoAprendizaje: "Calcular probabilidades condicionales y actualizar creencias a priori mediante el Teorema de Bayes para resolver problemas de clasificación y diagnóstico en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/teorema-bayes.jpg"
        alt="Fórmula del Teorema de Bayes P(A|B) = [P(A) * P(B|A)] / P(B) y componentes de probabilidad condicional"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      La <strong class="text-fuchsia-800">probabilidad condicional P(A | B)</strong> mide la posibilidad de que ocurra una hipótesis <strong>A</strong> sabiendo que ya observamos una evidencia <strong>B</strong> (lo que reduce el espacio muestral).
    </p>
    <p>
      El <strong class="text-violet-800">Teorema de Bayes</strong> actualiza nuestra estimación inicial (<strong class="text-cyan-800">a priori</strong>) con nueva evidencia para obtener la <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">probabilidad a posteriori</span>, base de filtros anti-spam y diagnóstico médico. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "gm-d5cB9Kdw",
  videoTitulo: "Aprende el Teorema de Bayes con un Ejemplo de Spam | Probabilidad Explicada Paso a Paso",
  urlVideo: "https://www.youtube.com/embed/gm-d5cB9Kdw",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · P(A|B) = [P(B|A)·P(A)] / P(B) · Clasificación</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Teorema de Bayes y Probabilidad Condicional en Clasificación
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Invierte probabilidades condicionales, construye árboles de decisión y actualiza creencias ante nueva evidencia.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Fórmula Maestra y los 3 Componentes Clave
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Permite calcular la probabilidad inversa <strong>P(A | B)</strong> cuando conocemos el comportamiento directo <strong>P(B | A)</strong>:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          P(A | B) = [ P(B | A) · P(A) ] / P(B)
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">A priori P(A):</strong> Estimación inicial antes de observar la evidencia <code>B</code>.</li>
          <li><strong class="text-violet-800">Verosimilitud P(B|A):</strong> Probabilidad de observar <code>B</code> dado que <code>A</code> ocurre.</li>
          <li><strong class="text-cyan-800">A posteriori P(A|B):</strong> Probabilidad actualizada de <code>A</code> una vez observada <code>B</code> (con <code>P(B) &gt; 0</code>).</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Probabilidad Total y Caso Anti-Spam
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>El denominador <code>P(B)</code> se obtiene sumando todas las ramas donde aparece la evidencia:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-amber-300 text-center font-mono text-xs font-bold text-slate-900">
          P(B) = P(B | A)·P(A) + P(B | ¬A)·P(¬A)
        </div>
        <p>En clasificación de correos (spam vs. no spam), observar una palabra indicadora actualiza la probabilidad de que el mensaje sea spam.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Independencia y Reglas de Precaución
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Eventos independientes:</strong> Si <code>A</code> y <code>B</code> son independientes, <code>P(A | B) = P(A)</code> y <code>P(A ∩ B) = P(A) · P(B)</code>.</li>
          <li><strong class="text-violet-800">No confundir direcciones:</strong> <code>P(A | B)</code> no es lo mismo que <code>P(B | A)</code>.</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="teorema-bayes">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>Si dos eventos <code>A</code> y <code>B</code> son estadísticamente independientes, ¿a qué es igual la probabilidad condicional <code>P(A | B)</code>?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="false" data-feedback="Incorrecto. Si A y B son independientes, conocer B no modifica la probabilidad de A." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">0</button>
        <button type="button" data-opcion="1" data-correcta="true" data-feedback="¡Correcto! Cuando A y B son independientes, P(A | B) = P(A)." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">P(A)</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. La probabilidad condicional de A dado B independiente es P(A)." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">P(B)</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. P(A) + P(B) corresponde a unión de eventos disjuntos, no a probabilidad condicional." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">P(A) + P(B)</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para aplicar el Teorema de Bayes en un problema de clasificación:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="b3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Dividir <code>P(B | A) · P(A)</code> entre la probabilidad total <code>P(B)</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="b1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Identificar la probabilidad a priori <code>P(A)</code> y las verosimilitudes <code>P(B|A)</code> y <code>P(B|¬A)</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="b2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Calcular la probabilidad total de la evidencia <code>P(B)</code> sumando las ramas.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Para aplicar la fórmula de probabilidad condicional <code>P(A | B)</code>, se requiere que el denominador cumpla <code>P(B) &gt; 0</code>.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! No es posible condicionar sobre un evento con probabilidad cero (P(B) > 0)." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. Si P(B) = 0, la expresión P(A ∩ B) / P(B) no está definida." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona el rol o fórmula correspondiente a cada término de Bayes:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">P(A):</span>
          <select data-concepto="P(A)" data-ans="a" aria-label="Relacionar P(A)" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Probabilidad a priori</option>
            <option value="b">Probabilidad a posteriori</option>
            <option value="c">P(A) · P(B) en eventos independientes</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">P(A | B):</span>
          <select data-concepto="P(A | B)" data-ans="b" aria-label="Relacionar P(A | B)" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Probabilidad a priori</option>
            <option value="b">Probabilidad a posteriori</option>
            <option value="c">P(A) · P(B) en eventos independientes</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">P(A ∩ B) independiente:</span>
          <select data-concepto="P(A ∩ B) independiente" data-ans="c" aria-label="Relacionar intersección independiente" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Probabilidad a priori</option>
            <option value="b">Probabilidad a posteriori</option>
            <option value="c">P(A) · P(B) en eventos independientes</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Si <code>P(B | A) · P(A) = 0.28</code> y <code>P(B) = 0.34</code>, ¿cuál es el numerador de <code>P(A | B)</code> en decimal?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="0.28" placeholder="Ej. 0.28" aria-label="Numerador de P(A | B)" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! El numerador P(B | A) · P(A) es 0.28." data-err="Inténtalo de nuevo (revisa el producto P(B | A) · P(A))." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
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
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] Si dos eventos A y B son estadísticamente independientes, ¿a qué es igual la probabilidad condicional P(A | B)?",
      "opciones": [
        "0",
        "P(A)",
        "P(B)",
        "P(A) + P(B)"
      ],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para aplicar el Teorema de Bayes en clasificación",
      "instrucciones": "Ordena la secuencia lógica para calcular la probabilidad a posteriori.",
      "items": [
        { "id": "b3", "texto": "Dividir P(B | A) · P(A) entre la probabilidad total P(B)." },
        { "id": "b1", "texto": "Identificar la probabilidad a priori P(A) y las verosimilitudes P(B|A) y P(B|¬A)." },
        { "id": "b2", "texto": "Calcular la probabilidad total de la evidencia P(B) sumando las ramas." }
      ],
      "respuestaCorrecta": ["b1", "b2", "b3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Para calcular P(A | B) se requiere que P(B) > 0.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada concepto con su definición o regla:",
      "pares": [
        { "concepto": "P(A)", "definicion": "Probabilidad a priori" },
        { "concepto": "P(A | B)", "definicion": "Probabilidad a posteriori" },
        { "concepto": "P(A ∩ B) independiente", "definicion": "P(A) · P(B) en eventos independientes" }
      ],
      "respuestaCorrecta": {
        "P(A)": "Probabilidad a priori",
        "P(A | B)": "Probabilidad a posteriori",
        "P(A ∩ B) independiente": "P(A) · P(B) en eventos independientes"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] Si P(B | A) · P(A) = 0.28 y P(B) = 0.34, ¿cuál es el valor del numerador?",
      "placeholder": "Escribe el decimal...",
      "respuestaCorrecta": "0.28"
    }
  ],
  quiz: [
    {
      "pregunta": "Si dos eventos A y B son estadísticamente independientes, ¿a qué es igual la probabilidad condicional P(A | B)?",
      "opciones": [
        "0",
        "P(A)",
        "P(B)",
        "P(A) + P(B)"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "En la expresión del Teorema de Bayes P(A|B) = [P(B|A)·P(A)] / P(B), ¿cómo se denomina el término P(A)?",
      "opciones": [
        "Probabilidad a posteriori",
        "Probabilidad a priori",
        "Verosimilitud marginal",
        "Desviación condicional"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Qué ocurre con la probabilidad conjunta P(A ∩ B) cuando A y B son eventos independientes?",
      "opciones": [
        "P(A ∩ B) = P(A) + P(B)",
        "P(A ∩ B) = P(A) · P(B)",
        "P(A ∩ B) = P(A) / P(B)",
        "P(A ∩ B) = 0"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "En el contexto de un filtro anti-spam bayesiano, ¿qué representa P(Spam | Palabra)?",
      "opciones": [
        "La probabilidad a priori de recibir cualquier correo",
        "La probabilidad a posteriori de que un correo sea spam dado que contiene cierta palabra",
        "La frecuencia total de palabras en el diccionario",
        "La probabilidad de que el servidor esté inactivo"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Qué condición debe cumplir el denominador P(B) para aplicar la fórmula de probabilidad condicional P(A|B)?",
      "opciones": [
        "P(B) = 0",
        "P(B) > 0",
        "P(B) = 1",
        "P(B) < 0"
      ],
      "respuestaCorrecta": 1
    }
  ]
};
