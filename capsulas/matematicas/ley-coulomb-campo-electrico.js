export default {
  vista: "redisenada",
  titulo: "Ley de Coulomb y Campo Eléctrico en Sistemas Discretos",
  area: "Matemáticas y ciencias básicas",
  subarea: "Electricidad y Magnetismo",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/ley-coloumb.jpg",
  temaColor: {
    "primario": "fuchsia",
    "secundario": "violet",
    "acento": "cyan",
    "destacado": "amber",
    "gradienteFondo": "from-fuchsia-50 via-violet-50 to-cyan-50",
    "bordePrincipal": "border-fuchsia-400"
  },
  tags: [
    "Electricidad y Magnetismo",
    "Física",
    "Electrostática",
    "Ley de Coulomb",
    "Superposición",
    "TIC"
  ],
  competenciaTemaCentral: "Electricidad y Magnetismo / Interacción electrostática, Ley de Coulomb y principio de superposición",
  objetivoAprendizaje: "Calcular la magnitud de la fuerza electrostática entre cargas puntuales y determinar el campo eléctrico resultante aplicando el principio de superposición en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/ley-coloumb.jpg"
        alt="Diagrama de dos cargas q1 y q2 separadas por distancia r y fórmula de la Ley de Coulomb"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      La <strong class="text-fuchsia-800">electrostática</strong> estudia las interacciones entre cargas eléctricas en reposo, fundamento físico de capacitores, semiconductores y pantallas táctiles capacitivas en <strong class="text-violet-800">TIC</strong>.
    </p>
    <p>
      Cuando intervienen múltiples cargas en un plano, el campo o fuerza total se obtiene sumando vectorialmente cada contribución individual mediante el <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">Principio de Superposición</span> y la <span class="bg-cyan-100 text-cyan-900 font-semibold px-1.5 py-0.5 rounded border border-cyan-300">Ley de Coulomb</span>. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "rAUF5E0COMY",
  videoTitulo: "Principio de Superposición | Campo Eléctrico y Ley de Coulomb con Ejemplos",
  urlVideo: "https://www.youtube.com/embed/rAUF5E0COMY",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · F = k·|q₁·q₂|/r² · Campo E · Superposición</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Ley de Coulomb y Campo Eléctrico en Sistemas Discretos
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Domina la interacción electrostática, la ley del inverso del cuadrado y la suma vectorial de campos eléctricos.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Ley de Coulomb y Campo Eléctrico Puntual
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Toda carga eléctrica genera un campo en el espacio que la rodea e interactúa con otras cargas según la ley del inverso del cuadrado:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          F = k · |q₁ · q₂| / r² &nbsp;&nbsp;|&nbsp;&nbsp; E = F / q₀ = k · |q| / r²
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Constante k:</strong> Aproximadamente <code>8.99 × 10⁹ N·m²/C²</code> (o <code>9 × 10⁹ N·m²/C²</code>) en el vacío o aire.</li>
          <li><strong class="text-violet-800">Sentido de campo y fuerza:</strong> Cargas opuestas se atraen y del mismo signo se repelen; el campo de una carga <code>(+)</code> apunta radialmente hacia afuera y el de una <code>(-)</code> hacia adentro.</li>
          <li><strong class="text-cyan-800">Unidades SI:</strong> Carga en <code>C</code>, distancia en <code>m</code>, fuerza en <code>N</code> y campo eléctrico en <code>N/C</code>.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Principio de Superposición en 2D
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>El campo eléctrico total en un punto <strong>P</strong> debido a varias cargas puntuales es la <strong>suma vectorial</strong> <code>E<sub>total</sub> = E₁ + E₂ + ... + E<sub>n</sub></code>:</p>
        <ol class="list-decimal pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Vector posición y distancia:</strong> Calcula el vector desde la carga al punto <code>P</code> y su distancia <code>r</code>.</li>
          <li><strong class="text-violet-800">Campo individual y componentes:</strong> Proyecta cada campo <code>E⃗<sub>i</sub></code> en sus componentes <code>E<sub>x</sub></code> y <code>E<sub>y</sub></code>.</li>
          <li><strong class="text-cyan-800">Resultante:</strong> Suma componentes por eje y obtén la magnitud <code>|E<sub>total</sub>| = √(E<sub>x</sub>² + E<sub>y</sub>²)</code>.</li>
        </ol>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Prefijos y Conversiones Rápidas
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Cargas:</strong> <code>mC = × 10⁻³ C</code>, <code>μC = × 10⁻⁶ C</code>, <code>nC = × 10⁻⁹ C</code>.</li>
          <li><strong class="text-violet-800">Longitudes:</strong> <code>cm = × 10⁻² m</code>, <code>mm = × 10⁻³ m</code>.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-amber-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300">4</span>
          Reglas de Oro para Evitar Errores
        </span>
        <i class="fas fa-chevron-down text-xs text-amber-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Valor absoluto y dirección:</strong> Usa <code>|q|</code> en la magnitud escalar y determina el sentido (atracción/repulsión o entrada/salida) según los signos de las cargas.</li>
          <li><strong class="text-violet-800">Distancia al cuadrado (r²):</strong> Si <code>r</code> se duplica, la fuerza o campo se reduce a <code>1/4</code>; si se reduce a la mitad, se cuadruplica.</li>
          <li><strong class="text-cyan-800">Cuadrante del vector:</strong> Al calcular ángulos con <code>tan⁻¹(E<sub>y</sub> / E<sub>x</sub>)</code>, ajusta el cuadrante cuando <code>E<sub>x</sub> &lt; 0</code>.</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="ley-coulomb">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>Si la distancia (<code>r</code>) entre dos cargas puntuales se duplica, ¿qué ocurre con la magnitud de la fuerza eléctrica entre ellas?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="false" data-feedback="Incorrecto. Como la fuerza varía con 1/r², duplicar r reduce la fuerza a la cuarta parte." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Se reduce a la mitad</button>
        <button type="button" data-opcion="1" data-correcta="true" data-feedback="¡Correcto! Al duplicar r, r² se vuelve 4 veces mayor y la fuerza queda en 1/4." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Se reduce a la cuarta parte</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. Al aumentar la distancia entre cargas, la magnitud de la fuerza disminuye." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Se duplica</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. La fuerza depende inversamente del cuadrado de la distancia." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Permanece constante</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para hallar el campo eléctrico resultante de varias cargas en un punto:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="c3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Sumar las componentes vectoriales de cada campo y calcular la magnitud resultante.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="c1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Convertir cargas a Coulombs (<code>C</code>) y distancias a metros (<code>m</code>).</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="c2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Calcular el campo eléctrico individual de cada carga y determinar su dirección.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Las líneas de campo eléctrico generadas por una carga puntual positiva aislada apuntan radialmente hacia afuera de la carga.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Por convención, el campo eléctrico sale radialmente de cargas positivas y entra a negativas." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. Una carga positiva genera campo saliente; una negativa, entrante." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la unidad, ley o comportamiento correspondiente a cada concepto:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Campo eléctrico (E):</span>
          <select data-concepto="Campo eléctrico (E)" data-ans="a" aria-label="Relacionar Campo eléctrico" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Se mide en Newton por Coulomb (N/C)</option>
            <option value="b">Suma vectorial de los campos individuales</option>
            <option value="c">Fuerza de atracción entre cargas (+ y -)</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Superposición:</span>
          <select data-concepto="Superposición" data-ans="b" aria-label="Relacionar Superposición" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Se mide en Newton por Coulomb (N/C)</option>
            <option value="b">Suma vectorial de los campos individuales</option>
            <option value="c">Fuerza de atracción entre cargas (+ y -)</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Cargas opuestas:</span>
          <select data-concepto="Cargas opuestas" data-ans="c" aria-label="Relacionar Cargas opuestas" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Se mide en Newton por Coulomb (N/C)</option>
            <option value="b">Suma vectorial de los campos individuales</option>
            <option value="c">Fuerza de atracción entre cargas (+ y -)</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>¿A qué potencia de 10 equivale el prefijo <code>micro (μ)</code> al convertir una carga de microcoulombs (<code>μC</code>) a coulombs (<code>C</code>)? Escribe solo el exponente (por ejemplo, <code>-3</code> o <code>-6</code>).</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="-6" placeholder="Ej. -6" aria-label="Exponente de microcoulomb" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! 1 μC = 10⁻⁶ C." data-err="Inténtalo de nuevo (recuerda que micro equivale a 10⁻⁶)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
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
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] Si la distancia (r) entre dos cargas puntuales se duplica, ¿qué ocurre con la magnitud de la fuerza eléctrica entre ellas?",
      "opciones": [
        "Se reduce a la mitad",
        "Se reduce a la cuarta parte",
        "Se duplica",
        "Permanece constante"
      ],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para hallar el campo eléctrico resultante de varias cargas",
      "instrucciones": "Ordena la aplicación del principio de superposición.",
      "items": [
        { "id": "c3", "texto": "Sumar las componentes vectoriales de cada campo y calcular la magnitud resultante." },
        { "id": "c1", "texto": "Convertir cargas a Coulombs (C) y distancias a metros (m)." },
        { "id": "c2", "texto": "Calcular el campo eléctrico individual de cada carga y determinar su dirección." }
      ],
      "respuestaCorrecta": ["c1", "c2", "c3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Las líneas de campo eléctrico generadas por una carga puntual positiva aislada apuntan radialmente hacia afuera.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada concepto con su unidad o regla:",
      "pares": [
        { "concepto": "Campo eléctrico (E)", "definicion": "Se mide en Newton por Coulomb (N/C)" },
        { "concepto": "Superposición", "definicion": "Suma vectorial de los campos individuales" },
        { "concepto": "Cargas opuestas", "definicion": "Fuerza de atracción entre cargas (+ y -)" }
      ],
      "respuestaCorrecta": {
        "Campo eléctrico (E)": "Se mide en Newton por Coulomb (N/C)",
        "Superposición": "Suma vectorial de los campos individuales",
        "Cargas opuestas": "Fuerza de atracción entre cargas (+ y -)"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] ¿Cuál es el exponente de 10 en 1 μC = 1 × 10^( ? ) C?",
      "placeholder": "Escribe el exponente...",
      "respuestaCorrecta": "-6"
    }
  ],
  quiz: [
    {
      "pregunta": "Si la distancia (r) entre dos cargas puntuales se duplica, ¿qué ocurre con la magnitud de la fuerza eléctrica entre ellas?",
      "opciones": [
        "Se reduce a la mitad",
        "Se reduce a la cuarta parte",
        "Se duplica",
        "Permanece constante"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cuál es la unidad de medida de la intensidad del campo eléctrico (E) en el Sistema Internacional?",
      "opciones": [
        "Newton por Coulomb (N/C)",
        "Tesla (T)",
        "Weber (Wb)",
        "Faradio (F)"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Hacia dónde apuntan las líneas de campo eléctrico generadas por una carga puntual positiva aislada?",
      "opciones": [
        "Radialmente hacia afuera de la carga",
        "Radialmente hacia adentro de la carga",
        "En círculos concéntricos alrededor de la carga",
        "Paralelas a la superficie terrestre"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Cómo se obtiene el campo eléctrico resultante en un punto cuando existen múltiples cargas discretas?",
      "opciones": [
        "Sumando escalarmente todas las magnitudes sin importar su dirección",
        "Aplicando el principio de superposición (suma vectorial de cada campo)",
        "Multiplicando las cargas entre sí",
        "Tomando únicamente el campo de la carga más cercana"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "De acuerdo con la Ley de Coulomb, si dos cargas puntuales tienen signos opuestos (+ y -), ¿cómo es la fuerza entre ellas?",
      "opciones": [
        "De repulsión",
        "De atracción",
        "Nula",
        "Perpendicular a la línea que las une"
      ],
      "respuestaCorrecta": 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "Al calcular la magnitud escalar de la fuerza en F = k · |q₁ · q₂| / r², ¿cómo se tratan los signos de las cargas?",
      "opciones": [
        "A) Se toma el valor absoluto |q| y el signo indica atracción o repulsión",
        "B) Se suman algebraicamente dentro del denominador",
        "C) Se ignoran por completo incluso para la dirección"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿A cuántos metros equivale una distancia de 25 cm?",
      "opciones": [
        "A) 0.25 m",
        "B) 25 m",
        "C) 2.5 m"
      ],
      "respuestaCorrecta": 0
    }
  ]
};

