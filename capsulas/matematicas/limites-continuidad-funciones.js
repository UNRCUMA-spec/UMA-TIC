export default {
  vista: "redisenada",
  titulo: "Límites, Límites Laterales y Continuidad de Funciones",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Diferencial",
  duracion: "9 min",
  nivel: "Básico",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/limites-continuidad-funcion.jpg",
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
    "Límites",
    "Continuidad",
    "Límites Laterales",
    "Funciones",
    "TIC"
  ],
  competenciaTemaCentral: "Cálculo Diferencial / Existencia de límites y condiciones de continuidad en un punto",
  objetivoAprendizaje: "Evaluar límites laterales y verificar las tres condiciones de continuidad de una función en un punto en un lapso de 9 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/limites-continuidad-funcion.jpg"
        alt="Gráfico de límites y continuidad con aproximación lateral y definición epsilon-delta"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      El <strong class="text-fuchsia-800">límite</strong> describe el comportamiento de una función cerca de un punto sin requerir que esté definida exactamente ahí, mientras que la <strong class="text-violet-800">continuidad</strong> exige coincidencia entre el valor de la función y el límite.
    </p>
    <p>
      Verificar <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">límites laterales iguales</span> es el primer paso para detectar discontinuidades evitables o de salto. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "o2UTk8bsLS0",
  videoTitulo: "Limites | Introducción y conceptos básicos",
  urlVideo: "https://www.youtube.com/embed/o2UTk8bsLS0",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · lim x→a · Límites Laterales · Continuidad</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Límites, Límites Laterales y Continuidad de Funciones
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Interpreta el límite desde la izquierda y la derecha y comprueba cuándo una función es continua en x = a.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Existencia del Límite por Límites Laterales
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <p>El límite <code>lim(x→a) f(x) = L</code> existe si y solo si el límite por la izquierda (<code>x → a⁻</code>) y el límite por la derecha (<code>x → a⁺</code>) existen y son iguales a <code>L</code>.</p>
        <p>Si ambos límites laterales existen pero toman valores distintos, el límite bilateral en <code>x = a</code> no existe (discontinuidad de salto).</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Tres Condiciones de Continuidad en x = a
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Existencia de f(a):</strong> La función está definida en <code>x = a</code>.</li>
          <li><strong class="text-violet-800">Existencia del límite:</strong> Existe <code>lim(x→a) f(x)</code> (límites laterales iguales y finitos).</li>
          <li><strong class="text-cyan-800">Coincidencia:</strong> <code>lim(x→a) f(x) = f(a)</code>.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Tipos de Discontinuidad
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Evitable (removible):</strong> Existe <code>lim(x→a) f(x)</code>, pero <code>f(a)</code> no está definida o difiere del límite.</li>
          <li><strong class="text-violet-800">De salto:</strong> Los límites laterales existen pero son distintos (frecuente en funciones por partes).</li>
          <li><strong class="text-cyan-800">Infinita o esencial:</strong> La función crece o decrece sin cota (o no tiende a un valor definido) cerca de <code>a</code>.</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="limites-continuidad">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>¿Qué condición es necesaria para que exista el límite bilateral <code>lim(x→a) f(x)</code>?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Para que exista el límite bilateral, ambos límites laterales deben existir y ser iguales." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Que los límites laterales existan y sean iguales</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. Un límite puede existir aunque f(a) valga distinto de cero o no exista." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Que f(a) valga cero</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. Muchas funciones no lineales tienen límite en un punto." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Que la función sea lineal</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. Puede haber asíntotas en otros puntos y aun así existir el límite en x = a." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Que no existan asíntotas en todo ℝ</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para analizar la continuidad de una función en <code>x = a</code>:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="l3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Comparar si <code>lim(x→a) f(x) = f(a)</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="l1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Verificar si <code>f(a)</code> está definida en el punto.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="l2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Calcular los límites laterales por izquierda y derecha cuando <code>x → a</code>.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Si el límite por la izquierda es <code>3</code> y el límite por la derecha es <code>7</code> en <code>x = 2</code>, el límite bilateral en <code>x = 2</code> no existe.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Como los límites laterales difieren (3 ≠ 7), el límite en x = 2 no existe." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. Para existir, los límites laterales deben coincidir." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la definición o criterio correspondiente a cada concepto:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Continuidad en x = a:</span>
          <select data-concepto="Continuidad en x = a" data-ans="a" aria-label="Relacionar Continuidad en x = a" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">lim(x→a) f(x) = f(a)</option>
            <option value="b">Límites laterales distintos</option>
            <option value="c">Existe el límite, pero f(a) no está definida o difiere</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Discontinuidad de salto:</span>
          <select data-concepto="Discontinuidad de salto" data-ans="b" aria-label="Relacionar Discontinuidad de salto" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">lim(x→a) f(x) = f(a)</option>
            <option value="b">Límites laterales distintos</option>
            <option value="c">Existe el límite, pero f(a) no está definida o difiere</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Discontinuidad evitable:</span>
          <select data-concepto="Discontinuidad evitable" data-ans="c" aria-label="Relacionar Discontinuidad evitable" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">lim(x→a) f(x) = f(a)</option>
            <option value="b">Límites laterales distintos</option>
            <option value="c">Existe el límite, pero f(a) no está definida o difiere</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Si <code>lim(x→4⁻) f(x) = 9</code> y <code>lim(x→4⁺) f(x) = 9</code>, ¿cuál es el valor de <code>lim(x→4) f(x)</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="9" placeholder="Escribe el número..." aria-label="Valor del límite en x = 4" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! Como ambos límites laterales valen 9, el límite en x = 4 es 9." data-err="Inténtalo de nuevo (ambos límites laterales coinciden en un valor)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "¿Qué condición es necesaria para que exista el límite bilateral lim(x→a) f(x)?",
  opciones: [
    "Que los límites laterales existan y sean iguales",
    "Que f(a) valga cero",
    "Que la función sea lineal",
    "Que no existan asíntotas en todo ℝ"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] ¿Qué condición es necesaria para que exista el límite bilateral lim(x→a) f(x)?",
      "opciones": [
        "Que los límites laterales existan y sean iguales",
        "Que f(a) valga cero",
        "Que la función sea lineal",
        "Que no existan asíntotas en todo ℝ"
      ],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para evaluar continuidad en x = a",
      "instrucciones": "Ordena el análisis de continuidad de una función en un punto dado.",
      "items": [
        { "id": "l3", "texto": "Comparar si el límite en x = a es igual a f(a)." },
        { "id": "l1", "texto": "Verificar si f(a) está definida." },
        { "id": "l2", "texto": "Calcular los límites laterales por izquierda y derecha cuando x tiende a a." }
      ],
      "respuestaCorrecta": ["l1", "l2", "l3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Si el límite por la izquierda es 3 y el límite por la derecha es 7 en x = 2, el límite en x = 2 no existe.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada concepto con su condición o característica:",
      "pares": [
        { "concepto": "Continuidad en x = a", "definicion": "lim(x→a) f(x) = f(a)" },
        { "concepto": "Discontinuidad de salto", "definicion": "Límites laterales distintos" },
        { "concepto": "Discontinuidad evitable", "definicion": "Existe el límite, pero f(a) no está definida o difiere" }
      ],
      "respuestaCorrecta": {
        "Continuidad en x = a": "lim(x→a) f(x) = f(a)",
        "Discontinuidad de salto": "Límites laterales distintos",
        "Discontinuidad evitable": "Existe el límite, pero f(a) no está definida o difiere"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] Si los límites laterales en x = 4 valen 9, ¿cuál es el valor de lim(x→4) f(x)?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "9"
    }
  ],
  quiz: [
    {
      "pregunta": "¿Qué condición es necesaria para que exista el límite bilateral lim(x→a) f(x)?",
      "opciones": [
        "Que los límites laterales existan y sean iguales",
        "Que f(a) valga cero",
        "Que la función sea lineal",
        "Que no existan asíntotas en todo ℝ"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Cuál de las siguientes igualdades resume la continuidad de f en x = a?",
      "opciones": [
        "lim(x→a) f(x) = f(a)",
        "f'(a) = 0",
        "f(a + h) = f(a)",
        "lim(x→∞) f(x) = a"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si el límite por la izquierda es 3 y el límite por la derecha es 7 en x = 2, ¿existe el límite en x = 2?",
      "opciones": [
        "No, porque los límites laterales difieren",
        "Sí, y vale 5",
        "Sí, y vale 10",
        "Depende de f(2)"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué tipo de discontinuidad ocurre cuando existe el límite en x = a, pero f(a) no está definida o toma un valor distinto?",
      "opciones": [
        "Discontinuidad evitable o removible",
        "Discontinuidad periódica",
        "Continuidad absoluta",
        "Asíntota horizontal"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué significa que x → a⁻ en el estudio de límites laterales?",
      "opciones": [
        "Que x se aproxima a 'a' por la izquierda (valores menores que 'a')",
        "Que 'a' es siempre un número negativo",
        "Que x tiende a menos infinito",
        "Que la función es negativa en todo su dominio"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "Una función polinomial es continua:",
      "opciones": [
        "A) En todos los números reales",
        "B) Solo en x > 0",
        "C) Únicamente en enteros"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si existe el límite en x = a pero f(a) no está definida, la discontinuidad es:",
      "opciones": [
        "A) Evitable (removible)",
        "B) Infinita",
        "C) Periódica"
      ],
      "respuestaCorrecta": 0
    }
  ]
};
