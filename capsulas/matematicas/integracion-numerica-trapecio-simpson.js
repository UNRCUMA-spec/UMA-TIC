export default {
  vista: "redisenada",
  titulo: "Integración Numérica: Regla del Trapecio y Simpson 1/3",
  area: "Matemáticas y ciencias básicas",
  subarea: "Métodos Numéricos",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/regla-simpson.jpg",
  temaColor: {
    "primario": "fuchsia",
    "secundario": "violet",
    "acento": "cyan",
    "destacado": "amber",
    "gradienteFondo": "from-fuchsia-50 via-violet-50 to-cyan-50",
    "bordePrincipal": "border-fuchsia-400"
  },
  tags: [
    "Métodos Numéricos",
    "Regla de Simpson",
    "Trapecio",
    "Aproximación",
    "TIC"
  ],
  competenciaTemaCentral: "Métodos Numéricos / Cuadratura numérica mediante fórmulas de Newton-Cotes",
  objetivoAprendizaje: "Aproximar integrales definidas de funciones complejas o datos discretos aplicando las reglas compuestas del Trapecio y Simpson 1/3 en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/regla-simpson.jpg"
        alt="Integración por la Regla de Simpson 1/3 de aplicación múltiple"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      Cuando una integral definida carece de antiderivada elemental o proviene de mediciones discretas de sensores, la <strong class="text-fuchsia-800">cuadratura numérica</strong> divide <code>[a, b]</code> en <code>n</code> subintervalos de ancho <strong class="text-violet-800">h = (b - a)/n</strong>.
    </p>
    <p>
      La <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">Regla del Trapecio</span> interpola segmentos lineales, mientras que <span class="bg-cyan-100 text-cyan-900 font-semibold px-1.5 py-0.5 rounded border border-cyan-300">Simpson 1/3</span> ajusta arcos parabólicos exigiendo <code>n</code> par. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "hITvDl921Q4",
  videoTitulo: "Integración numérica: reglas del trapecio y de Simpson",
  urlVideo: "https://www.youtube.com/embed/hITvDl921Q4",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · Trapecio · Simpson 1/3 · Newton-Cotes</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Integración Numérica: Regla del Trapecio y Simpson 1/3
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Guía de las fórmulas compuestas del Trapecio y Simpson 1/3, tabla comparativa de precisión y trucos de resolución rápida.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Preparación de la Malla (Paso Común)
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Divide el intervalo cerrado <strong>[a, b]</strong> en <strong>n</strong> subintervalos iguales cuando una función carece de antiderivada elemental (como <code>e<sup>-x²</sup></code>) o se trabaja con datos de sensores:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 font-mono text-xs text-slate-900 space-y-1">
          <p><strong>• Ancho de paso (h):</strong> h = (b - a) / n</p>
          <p><strong>• Nodos (x<sub>i</sub>):</strong> x<sub>i</sub> = a + i · h &nbsp;(para i = 0, 1, 2, ..., n)</p>
        </div>
        <p>Si tienes <code>n</code> subintervalos, siempre tendrás <strong>n + 1</strong> puntos totales desde <code>x<sub>0</sub> = a</code> hasta <code>x<sub>n</sub> = b</code>.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Fórmulas Compuestas: Trapecio y Simpson 1/3
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-3 leading-relaxed">
        <div class="space-y-1">
          <p><strong class="text-fuchsia-800">A. Regla Compuesta del Trapecio (cualquier n ≥ 1):</strong> Une puntos consecutivos con segmentos lineales (grado 1):</p>
          <div class="bg-gradient-to-r from-fuchsia-50 to-cyan-50 p-2 rounded-lg border border-violet-300 text-center font-mono text-xs font-bold text-slate-900">
            ∫<sub>a</sub><sup>b</sup> f(x)dx ≈ (h / 2) · [ f(x<sub>0</sub>) + 2·Σf(x<sub>i</sub>) + f(x<sub>n</sub>) ]
          </div>
          <p class="text-[11px] text-slate-600">Patrón de pesos: <code>[1, 2, 2, 2, ..., 2, 1]</code>.</p>
        </div>

        <div class="space-y-1">
          <p><strong class="text-violet-800">B. Regla Compuesta de Simpson 1/3 (exige n par):</strong> Ajusta arcos parabólicos (grado 2) cada dos subintervalos:</p>
          <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2 rounded-lg border border-cyan-300 text-center font-mono text-xs font-bold text-slate-900">
            ∫<sub>a</sub><sup>b</sup> f(x)dx ≈ (h / 3) · [ f(x<sub>0</sub>) + 4·Σf(x<sub>impar</sub>) + 2·Σf(x<sub>par</sub>) + f(x<sub>n</sub>) ]
          </div>
          <p class="text-[11px] text-slate-600">Patrón de pesos: <code>[1, 4, 2, 4, 2, ..., 4, 1]</code>.</p>
        </div>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Comparación Rápida y Precisión
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed overflow-x-auto">
        <table class="w-full text-xs text-left border-collapse">
          <thead>
            <tr class="bg-violet-700 text-white">
              <th class="p-2 rounded-tl-lg">Característica</th>
              <th class="p-2">Trapecio Compuesto</th>
              <th class="p-2 rounded-tr-lg">Simpson 1/3 Compuesto</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-violet-100">
            <tr>
              <td class="p-2 font-semibold text-slate-800">Geometría</td>
              <td class="p-2 text-slate-600">Segmentos rectos (grado 1)</td>
              <td class="p-2 text-slate-600">Arcos parabólicos (grado 2)</td>
            </tr>
            <tr class="bg-fuchsia-50/40">
              <td class="p-2 font-semibold text-slate-800">Requisito para n</td>
              <td class="p-2 text-slate-600">Cualquier entero (n ≥ 1)</td>
              <td class="p-2 font-bold text-fuchsia-800">Estrictamente par (2, 4, 6...)</td>
            </tr>
            <tr>
              <td class="p-2 font-semibold text-slate-800">Orden del error</td>
              <td class="p-2 text-slate-600">O(h²) (Error moderado)</td>
              <td class="p-2 text-slate-600">O(h⁴) (Error muy bajo)</td>
            </tr>
            <tr class="bg-fuchsia-50/40">
              <td class="p-2 font-semibold text-slate-800">Exactitud</td>
              <td class="p-2 text-slate-600">Polinomios de grado ≤ 1</td>
              <td class="p-2 text-slate-600">Polinomios de grado ≤ 3</td>
            </tr>
          </tbody>
        </table>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-amber-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300">4</span>
          Trucos y Consejos para Resolver en 10 Minutos
        </span>
        <i class="fas fa-chevron-down text-xs text-amber-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Puntos vs. Subintervalos:</strong> Con <code>7</code> mediciones tienes <code>n = 7 - 1 = 6</code> subintervalos (par, aplica Simpson 1/3).</li>
          <li><strong class="text-violet-800">Si n es impar (ej. n = 5):</strong> Aplica Simpson 1/3 en los primeros 4 subintervalos y cierra el último con Trapecio simple.</li>
          <li><strong class="text-cyan-800">Calculadora en RAD:</strong> En funciones trigonométricas, verifica que esté en radianes (RAD) y no en grados (DEG).</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="trapecio-simpson">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>¿Qué requisito debe cumplir el número de subintervalos (<code>n</code>) para aplicar la regla compuesta de <strong>Simpson 1/3</strong>?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="false" data-feedback="Incorrecto. Simpson 1/3 requiere un número par de subintervalos, no necesariamente primo." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">n debe ser un número primo</button>
        <button type="button" data-opcion="1" data-correcta="true" data-feedback="¡Correcto! Simpson 1/3 agrupa subintervalos de dos en dos, por lo que n debe ser par." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">n debe ser un número par</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. El requisito de Simpson 1/3 es que n sea par (2, 4, 6...)." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">n debe ser múltiplo de 3</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. Un n impar no completa pares de subintervalos sin combinar reglas." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">n puede ser cualquier entero impar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para aplicar cuadratura numérica en <code>[a, b]</code>:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="n3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Evaluar <code>f(x<sub>i</sub>)</code> en cada nodo y aplicar los pesos de Trapecio o Simpson 1/3.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="n1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Definir el intervalo <code>[a, b]</code> y elegir el número de subintervalos <code>n</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="n2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Calcular el ancho de paso <code>h = (b - a) / n</code> y generar los nodos <code>x<sub>i</sub></code>.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Si divides un intervalo en <code>n</code> subintervalos iguales, obtienes <code>n + 1</code> nodos o puntos de evaluación.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Los nodos van de x_0 a x_n, lo que suma n + 1 puntos." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. Hay n subintervalos y n + 1 nodos (x_0 hasta x_n)." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la característica o fórmula correcta para cada regla:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Regla del Trapecio:</span>
          <select data-concepto="Regla del Trapecio" data-ans="a" aria-label="Relacionar Regla del Trapecio" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Segmentos lineales (grado 1) y cualquier n ≥ 1</option>
            <option value="b">Arcos parabólicos (grado 2) y n par</option>
            <option value="c">h = (b - a) / n</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Regla Simpson 1/3:</span>
          <select data-concepto="Regla Simpson 1/3" data-ans="b" aria-label="Relacionar Regla Simpson 1/3" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Segmentos lineales (grado 1) y cualquier n ≥ 1</option>
            <option value="b">Arcos parabólicos (grado 2) y n par</option>
            <option value="c">h = (b - a) / n</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Ancho de paso h:</span>
          <select data-concepto="Ancho de paso h" data-ans="c" aria-label="Relacionar Ancho de paso h" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Segmentos lineales (grado 1) y cualquier n ≥ 1</option>
            <option value="b">Arcos parabólicos (grado 2) y n par</option>
            <option value="c">h = (b - a) / n</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>En el intervalo <code>[0, 6]</code> dividido en <code>n = 3</code> subintervalos iguales, ¿cuál es el ancho de paso <code>h</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="2" placeholder="Escribe el número..." aria-label="Ancho de paso h" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! h = (6 - 0) / 3 = 2." data-err="Inténtalo de nuevo (calcula h = (b - a) / n)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "¿Qué requisito debe cumplir el número de subintervalos (n) para poder aplicar la regla compuesta de Simpson 1/3?",
  opciones: [
    "n debe ser un número primo",
    "n debe ser un número par",
    "n debe ser múltiplo de 3",
    "n puede ser cualquier entero impar"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] ¿Qué requisito debe cumplir el número de subintervalos (n) para poder aplicar la regla compuesta de Simpson 1/3?",
      "opciones": [
        "n debe ser un número primo",
        "n debe ser un número par",
        "n debe ser múltiplo de 3",
        "n puede ser cualquier entero impar"
      ],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para aplicar cuadratura numérica en [a, b]",
      "instrucciones": "Ordena la preparación de la malla y aplicación de las fórmulas compuestas.",
      "items": [
        { "id": "n3", "texto": "Evaluar f(x_i) en cada nodo y aplicar los pesos de Trapecio o Simpson 1/3." },
        { "id": "n1", "texto": "Definir el intervalo [a, b] y elegir el número de subintervalos n." },
        { "id": "n2", "texto": "Calcular el ancho de paso h = (b - a) / n y generar los nodos x_i." }
      ],
      "respuestaCorrecta": ["n1", "n2", "n3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Si divides un intervalo en n subintervalos iguales, obtienes n + 1 nodos o puntos de evaluación.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada concepto con su característica o fórmula:",
      "pares": [
        { "concepto": "Regla del Trapecio", "definicion": "Segmentos lineales (grado 1) y cualquier n ≥ 1" },
        { "concepto": "Regla Simpson 1/3", "definicion": "Arcos parabólicos (grado 2) y n par" },
        { "concepto": "Ancho de paso h", "definicion": "h = (b - a) / n" }
      ],
      "respuestaCorrecta": {
        "Regla del Trapecio": "Segmentos lineales (grado 1) y cualquier n ≥ 1",
        "Regla Simpson 1/3": "Arcos parabólicos (grado 2) y n par",
        "Ancho de paso h": "h = (b - a) / n"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] En el intervalo [0, 6] dividido en n = 3 subintervalos iguales, ¿cuál es el ancho de paso h?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "2"
    }
  ],
  quiz: [
    {
      "pregunta": "¿Qué requisito debe cumplir el número de subintervalos (n) para poder aplicar la regla compuesta de Simpson 1/3?",
      "opciones": [
        "n debe ser un número primo",
        "n debe ser un número par",
        "n debe ser múltiplo de 3",
        "n puede ser cualquier entero impar"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Qué tipo de polinomio interpolador utiliza la regla de Simpson 1/3 para aproximar la curva en cada par de subintervalos?",
      "opciones": [
        "Polinomio lineal (grado 1)",
        "Polinomio cuadrático o parábola (grado 2)",
        "Polinomio cúbico (grado 3)",
        "Polinomio constante (grado 0)"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cómo se calcula el tamaño de paso h al dividir el intervalo [a, b] en n subintervalos iguales?",
      "opciones": [
        "h = (b - a) / n",
        "h = (a + b) / n",
        "h = n / (b - a)",
        "h = (b - a) · n"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué figura geométrica utiliza la Regla del Trapecio para aproximar el área en cada subintervalo?",
      "opciones": [
        "Rectángulos de altura fija",
        "Trapecios unidos por segmentos rectos entre puntos consecutivos",
        "Arcos circulares",
        "Polinomios cúbicos"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Por qué la regla de Simpson 1/3 suele ser más precisa que la regla del Trapecio para funciones suaves?",
      "opciones": [
        "Porque ignora los extremos del intervalo",
        "Porque ajusta parábolas (polinomios de grado 2) que siguen mejor la curvatura",
        "Porque usa menos evaluaciones de la función",
        "Porque solo funciona con funciones lineales"
      ],
      "respuestaCorrecta": 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "En la regla compuesta de Simpson 1/3, ¿cuál es el orden del error?",
      "opciones": [
        "A) O(h⁴)",
        "B) O(h)",
        "C) O(1/h)"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si un sensor entrega 7 mediciones equiespaciadas, ¿cuántos subintervalos n se forman?",
      "opciones": [
        "A) 6 subintervalos",
        "B) 7 subintervalos",
        "C) 8 subintervalos"
      ],
      "respuestaCorrecta": 0
    }
  ],
  referencias: [
    {
      "titulo": "Integración numérica: reglas del trapecio y de Simpson (video en español).",
      "url": "https://www.youtube.com/watch?v=hITvDl921Q4"
    }
  ]
};
