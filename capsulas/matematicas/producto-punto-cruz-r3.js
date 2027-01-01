export default {
  vista: "redisenada",
  titulo: "Producto Punto, Producto Cruz y Geometría en ℝ³",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Vectorial",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/producto-punto-cruz.jpg",
  temaColor: {
    primario: "fuchsia",
    secundario: "violet",
    acento: "cyan",
    destacado: "amber",
    gradienteFondo: "from-fuchsia-50 via-violet-50 to-cyan-50",
    bordePrincipal: "border-fuchsia-400"
  },
  tags: [
    "Cálculo Vectorial",
    "Vectores",
    "Producto Punto",
    "Producto Cruz",
    "Gráficos 3D",
    "TIC"
  ],
  competenciaTemaCentral: "Cálculo Vectorial / Producto escalar (u·v), producto vectorial (u×v) y ortogonalidad en ℝ³",
  objetivoAprendizaje: "Diferenciar el producto punto y el producto cruz en el espacio tridimensional para verificar ortogonalidad y calcular vectores normales a superficies en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/producto-punto-cruz.jpg"
        alt="Regla de la mano derecha, paralelogramo y vector normal del producto cruz en el espacio"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      El <strong class="text-fuchsia-800">análisis vectorial en ℝ³</strong> modela fuerzas, trayectorias y superficies en entornos tridimensionales expresando cualquier vector como combinación lineal de la base canónica (<strong class="text-violet-800">î, ĵ, k̂</strong>).
    </p>
    <p>
      Sus dos operaciones clave son el <strong class="text-cyan-800">Producto Punto</strong> (que devuelve un escalar para medir ángulos y ortogonalidad) y el <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">Producto Cruz</span> (que genera un vector normal indispensable en gráficos 3D y física). Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "5zsfjUHsf7M",
  videoTitulo: "Producto punto y producto cruz, Cálculo de varias variables clase 2",
  urlVideo: "https://www.youtube.com/embed/5zsfjUHsf7M",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · u · v vs. u × v · Geometría en ℝ³</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Producto Punto, Producto Cruz y Geometría en ℝ³
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Verifica perpendicularidad, calcula determinantes 3×3 y obtén vectores normales de superficie en ℝ³.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Producto Punto (Escalar) y Ortogonalidad
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Dados <strong>u = (x₁, y₁, z₁)</strong> y <strong>v = (x₂, y₂, z₂)</strong>, el producto punto devuelve un escalar:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          u · v = x₁x₂ + y₁y₂ + z₁z₂ = |u| |v| cos(θ)
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-violet-800">Ortogonalidad:</strong> Si <code>u · v = 0</code> (con vectores no nulos), son perpendiculares (<code>θ = 90°</code>).</li>
          <li><strong class="text-cyan-800">Signo y norma:</strong> <code>u · v &gt; 0</code> indica ángulo agudo, <code>u · v &lt; 0</code> ángulo obtuso, y <code>u · u = |u|²</code>.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Producto Cruz (Vectorial) y Área de Paralelogramo
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>El producto cruz genera un vector perpendicular a <strong>u</strong> y <strong>v</strong> mediante determinante 3×3 (con signos alternados <code>+ î, - ĵ, + k̂</code>):</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-amber-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          |u × v| = |u| |v| sen(θ) = Área del Paralelogramo
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Anticonmutatividad:</strong> <code>u × v = -(v × u)</code>.</li>
          <li><strong class="text-violet-800">Paralelismo:</strong> Si <code>u</code> y <code>v</code> son paralelos (o en <code>u × u</code>), el resultado es el vector nulo <code>(0, 0, 0)</code>.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Verificación Rápida y Aplicaciones en 3D
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Chequeo de ortogonalidad:</strong> Para <code>w = u × v</code>, debe cumplirse <code>w · u = 0</code> y <code>w · v = 0</code>.</li>
          <li><strong class="text-violet-800">Gráficos 3D y normales:</strong> Las normales de triángulos y caras permiten calcular iluminación y reflexión de luz en escenas 3D.</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="producto-punto-cruz">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>Si dos vectores no nulos <code>u</code> y <code>v</code> en ℝ³ son perpendiculares (ortogonales), ¿cuál es el resultado de su producto punto (<code>u · v</code>)?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="false" data-feedback="Incorrecto. Como cos(90°) = 0, el producto punto de vectores ortogonales vale 0." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">1</button>
        <button type="button" data-opcion="1" data-correcta="true" data-feedback="¡Correcto! Si u y v son ortogonales, u · v = |u||v|cos(90°) = 0." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">0</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. El producto punto entrega un escalar, no un vector." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">El vector nulo (0,0,0)</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. El resultado escalar en ortogonalidad es 0." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">-1</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para calcular y validar un producto cruz <code>w = u × v</code> en ℝ³:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="p3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Comprobar ortogonalidad verificando que <code>w · u = 0</code> y <code>w · v = 0</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="p1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Plantear el determinante con <code>î, ĵ, k̂</code> en la primera fila y las componentes de <code>u</code> y <code>v</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="p2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Expandir por cofactores aplicando el signo menos en la componente <code>ĵ</code>.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>El producto cruz es anticonmutativo en ℝ³: invertir el orden de los vectores invierte el sentido del vector resultante (<code>u × v = -(v × u)</code>).</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Al intercambiar u y v en el determinante, el vector resultante cambia de sentido: u × v = -(v × u)." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. A diferencia del producto punto, el producto cruz no es conmutativo." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la propiedad o interpretación geométrica correspondiente a cada expresión:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">u · v = 0 (u, v ≠ 0):</span>
          <select data-concepto="u · v = 0" data-ans="a" aria-label="Relacionar ortogonalidad" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Vectores ortogonales (90°)</option>
            <option value="b">Área del paralelogramo formado por u y v</option>
            <option value="c">Vector nulo (0, 0, 0)</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">|u × v|:</span>
          <select data-concepto="|u × v|" data-ans="b" aria-label="Relacionar magnitud del producto cruz" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Vectores ortogonales (90°)</option>
            <option value="b">Área del paralelogramo formado por u y v</option>
            <option value="c">Vector nulo (0, 0, 0)</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">u × u:</span>
          <select data-concepto="u × u" data-ans="c" aria-label="Relacionar producto cruz consigo mismo" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Vectores ortogonales (90°)</option>
            <option value="b">Área del paralelogramo formado por u y v</option>
            <option value="c">Vector nulo (0, 0, 0)</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Calcula el producto punto escalar de <code>u = (2, 3, 1)</code> y <code>v = (4, -1, 5)</code>: <code>2(4) + 3(-1) + 1(5)</code>.</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="10" placeholder="Escribe el número..." aria-label="Resultado del producto punto" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! 8 - 3 + 5 = 10." data-err="Inténtalo de nuevo (calcula 8 - 3 + 5)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "Si dos vectores no nulos u y v en ℝ³ son perpendiculares (ortogonales), ¿cuál es el resultado de su producto punto (u · v)?",
  opciones: [
    "1",
    "0",
    "El vector nulo (0,0,0)",
    "-1"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] Si dos vectores no nulos u y v en ℝ³ son perpendiculares (ortogonales), ¿cuál es el resultado de su producto punto (u · v)?",
      "opciones": [
        "1",
        "0",
        "El vector nulo (0,0,0)",
        "-1"
      ],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para calcular y validar w = u × v en ℝ³",
      "instrucciones": "Ordena el cálculo y la verificación del producto cruz.",
      "items": [
        { "id": "p3", "texto": "Comprobar ortogonalidad verificando que w · u = 0 y w · v = 0." },
        { "id": "p1", "texto": "Plantear el determinante con î, ĵ, k̂ en la primera fila y las componentes de u y v." },
        { "id": "p2", "texto": "Expandir por cofactores aplicando el signo menos en la componente ĵ." }
      ],
      "respuestaCorrecta": ["p1", "p2", "p3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] El producto cruz es anticonmutativo en ℝ³: u × v = -(v × u).",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada expresión con su propiedad o significado:",
      "pares": [
        { "concepto": "u · v = 0", "definicion": "Vectores ortogonales (90°)" },
        { "concepto": "|u × v|", "definicion": "Área del paralelogramo formado por u y v" },
        { "concepto": "u × u", "definicion": "Vector nulo (0, 0, 0)" }
      ],
      "respuestaCorrecta": {
        "u · v = 0": "Vectores ortogonales (90°)",
        "|u × v|": "Área del paralelogramo formado por u y v",
        "u × u": "Vector nulo (0, 0, 0)"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] ¿Cuánto vale el producto punto de u = (2, 3, 1) y v = (4, -1, 5)?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "10"
    }
  ],
  quiz: [
    {
      "pregunta": "Si dos vectores no nulos u y v en ℝ³ son perpendiculares (ortogonales), ¿cuál es el resultado de su producto punto (u · v)?",
      "opciones": [
        "1",
        "0",
        "El vector nulo (0,0,0)",
        "-1"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cuál es el resultado de calcular el producto cruz de un vector consigo mismo (u × u) en ℝ³?",
      "opciones": [
        "El vector nulo (0,0,0)",
        "El escalar |u|²",
        "El escalar 1",
        "Un vector unitario paralelo"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué tipo de entidad matemática resulta al calcular el producto vectorial (u × v) en ℝ³?",
      "opciones": [
        "Un número escalar",
        "Un vector perpendicular tanto a u como a v",
        "Una matriz de 3×3",
        "Un ángulo en radianes"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Qué propiedad cumple el producto cruz respecto al orden de los vectores (u × v frente a v × u)?",
      "opciones": [
        "Es conmutativo: u × v = v × u",
        "Es anticonmutativo: u × v = -(v × u)",
        "Siempre da el mismo vector unitario",
        "No está definido si se invierte el orden"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "Geométricamente, ¿qué representa la magnitud |u × v| de dos vectores no paralelos en ℝ³?",
      "opciones": [
        "La longitud de la suma u + v",
        "El área del paralelogramo formado por u y v",
        "El volumen de una esfera",
        "La proyección escalar de u sobre v"
      ],
      "respuestaCorrecta": 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "¿A qué equivale el área de un triángulo formado por dos vectores u y v en ℝ³?",
      "opciones": [
        "A) (1/2) |u × v|",
        "B) u · v",
        "C) |u| + |v|"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué signo lleva la componente ĵ al expandir el determinante 3×3 de u × v?",
      "opciones": [
        "A) Signo negativo (-)",
        "B) Siempre positivo (+)",
        "C) Cero"
      ],
      "respuestaCorrecta": 0
    }
  ]
};

