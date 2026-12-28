export default {
  vista: "redisenada",
  titulo: "Determinantes, Regla de Sarrus y Propiedades Matriciales",
  area: "Matemáticas y ciencias básicas",
  subarea: "Álgebra",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/regla-de-sarrus.jpg",
  temaColor: {
    "primario": "fuchsia",
    "secundario": "violet",
    "acento": "cyan",
    "destacado": "amber",
    "gradienteFondo": "from-fuchsia-50 via-violet-50 to-cyan-50",
    "bordePrincipal": "border-fuchsia-400"
  },
  tags: [
    "Álgebra",
    "Determinantes",
    "Regla de Sarrus",
    "Matrices Cuadradas",
    "Sistemas Lineales",
    "TIC"
  ],
  competenciaTemaCentral: "Álgebra / Cálculo e interpretación del determinante en matrices cuadradas",
  objetivoAprendizaje: "Calcular determinantes de matrices cuadradas mediante cofactores y la regla de Sarrus e interpretar cuándo una matriz es invertible en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/regla-de-sarrus.jpg"
        alt="Regla de Sarrus: diagonales principales positivas y diagonales secundarias negativas"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      El <strong class="text-fuchsia-800">determinante</strong> asocia un valor escalar a cada <strong class="text-violet-800">matriz cuadrada</strong>, indicando si el sistema lineal o transformación asociada conserva volumen o colapsa dimensiones.
    </p>
    <p>
      Cuando <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">det(A) ≠ 0</span>, la matriz es invertible y posee solución única; si es cero, es singular. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "8OnOZvc5rFQ",
  videoTitulo: "Determinante de una matriz de 3x3 Regla de Sarrus",
  urlVideo: "https://www.youtube.com/embed/8OnOZvc5rFQ",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · det(A) · Sarrus 3×3 · Invertibilidad</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Determinantes, Regla de Sarrus y Propiedades Matriciales
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Aprende a calcular determinantes de 2×2 y 3×3 sin errores de signo y a usar sus propiedades clave en álgebra lineal.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Determinante 2×2 y Regla de Sarrus en 3×3
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          det([[a, b], [c, d]]) = a·d - b·c
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Diagonal principal menos secundaria:</strong> En 2×2 restas el producto de la diagonal descendente (<code>a·d</code>) menos la ascendente (<code>b·c</code>).</li>
          <li><strong class="text-violet-800">Regla de Sarrus (3×3):</strong> Repites las dos primeras filas abajo (o columnas a la derecha), sumas los productos de las 3 diagonales descendentes (+) y restas los de las 3 ascendentes (−).</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Propiedades Clave de los Determinantes
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Intercambio de filas:</strong> Al intercambiar dos filas o columnas, el determinante cambia de signo.</li>
          <li><strong class="text-violet-800">Fila o columna nula:</strong> Si una fila o columna es toda de ceros, el determinante vale <code>0</code>.</li>
          <li><strong class="text-cyan-800">Producto y transpuesta:</strong> <code>det(Aᵀ) = det(A)</code> y <code>det(A·B) = det(A)·det(B)</code>.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Singularidad, Invertibilidad y Cofactores
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <p>
          Una matriz cuadrada <code>A</code> es <strong>invertible</strong> (no singular) si y solo si <code>det(A) ≠ 0</code>. Para matrices de orden mayor a 3×3, el cálculo se generaliza mediante expansión por cofactores o reducción por filas.
        </p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-amber-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300">4</span>
          Ejemplo rápido de cálculo 2×2
        </span>
        <i class="fas fa-chevron-down text-xs text-amber-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>
          Para la matriz <code>[[4, 2], [1, 3]]</code>, multiplicamos la diagonal principal <code>4 × 3 = 12</code> y restamos el producto de la secundaria <code>2 × 1 = 2</code>, obteniendo <code>det(A) = 12 - 2 = 10</code>.
        </p>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>¿Cuál es el determinante de la matriz <code>[[4, 2], [1, 3]]</code>?</p>
      <div class="grid grid-cols-2 gap-2">
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='¡Correcto! (4)(3) - (2)(1) = 12 - 2 = 10.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-emerald-700'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">10</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. Recuerda restar (2)(1), no sumarlo.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">14</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. Revisa el producto de la diagonal principal 4×3.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">2</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. 12 - 2 = 10.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">6</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 4) para aplicar la <strong>Regla de Sarrus</strong> en una matriz 3×3:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="4" data-ans="4" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Restar la suma de las diagonales secundarias a la suma de las principales.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="4" data-ans="1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Verificar que la matriz sea cuadrada de orden 3×3.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="4" data-ans="2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Repetir las dos primeras filas debajo de la tercera fila.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="4" data-ans="3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Multiplicar los elementos de cada diagonal principal y secundaria.</span></div>
      </div>
      <button type="button" onclick="const inputs=[...this.previousElementSibling.querySelectorAll('input')]; const ok=inputs.every(i=>i.value===i.dataset.ans); this.nextElementSibling.textContent=ok?'¡Orden correcto (1, 2, 3, 4)!':'Revisa el orden e inténtalo de nuevo.'; this.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Si el determinante de una matriz cuadrada <code>A</code> es igual a <code>0</code>, la matriz es <strong>singular</strong> (no invertible).</p>
      <div class="flex gap-2">
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='¡Correcto! Cuando det(A) = 0 la matriz es singular y no tiene inversa.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-emerald-700'" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. Una matriz con determinante cero no es invertible.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona el efecto o propiedad correspondiente a cada caso:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Intercambiar dos filas:</span>
          <select data-ans="a" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Cambia el signo del determinante</option>
            <option value="b">Hace que el determinante valga 0</option>
            <option value="c">Mantiene el mismo valor: det(Aᵀ) = det(A)</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Fila o columna nula:</span>
          <select data-ans="b" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Cambia el signo del determinante</option>
            <option value="b">Hace que el determinante valga 0</option>
            <option value="c">Mantiene el mismo valor: det(Aᵀ) = det(A)</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Transponer la matriz:</span>
          <select data-ans="c" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Cambia el signo del determinante</option>
            <option value="b">Hace que el determinante valga 0</option>
            <option value="c">Mantiene el mismo valor: det(Aᵀ) = det(A)</option>
          </select>
        </div>
      </div>
      <button type="button" onclick="const sels=[...this.previousElementSibling.querySelectorAll('select')]; const ok=sels.every(s=>s.value===s.dataset.ans); this.nextElementSibling.textContent=ok?'¡Excelente! Todas las relaciones coinciden.':'Al menos una relación es incorrecta.'; this.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Si <code>det(A) = 5</code>, ¿cuál es el valor numérico de <code>det(Aᵀ)</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" placeholder="Escribe el número..." class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" onclick="const val=this.previousElementSibling.value.trim(); const ok=(val==='5'); this.parentElement.nextElementSibling.textContent=ok?'¡Correcto! det(Aᵀ) = det(A) = 5.':'Inténtalo de nuevo (recuerda que det(Aᵀ) = det(A)).'; this.parentElement.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "¿Cuál es el determinante de la matriz [[4, 2], [1, 3]]?",
  opciones: [
    "10",
    "14",
    "2",
    "6"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] ¿Cuál es el determinante de la matriz [[4, 2], [1, 3]]?",
      "opciones": [
        "10",
        "14",
        "2",
        "6"
      ],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para aplicar la Regla de Sarrus en una matriz 3×3",
      "instrucciones": "Coloca en orden la secuencia para calcular el determinante de una matriz de 3×3.",
      "items": [
        { "id": "s4", "texto": "Restar la suma de las diagonales secundarias a la suma de las principales." },
        { "id": "s1", "texto": "Verificar que la matriz sea cuadrada de orden 3×3." },
        { "id": "s2", "texto": "Repetir las dos primeras filas debajo de la tercera fila." },
        { "id": "s3", "texto": "Multiplicar los elementos de cada diagonal principal y secundaria." }
      ],
      "respuestaCorrecta": ["s1", "s2", "s3", "s4"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Si el determinante de una matriz cuadrada A es igual a 0, la matriz es singular (no invertible).",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada operación o condición con su efecto en el determinante:",
      "pares": [
        { "concepto": "Intercambiar dos filas", "definicion": "Cambia el signo del determinante" },
        { "concepto": "Fila o columna nula", "definicion": "Hace que el determinante valga 0" },
        { "concepto": "Transponer la matriz", "definicion": "Mantiene el mismo valor: det(Aᵀ) = det(A)" }
      ],
      "respuestaCorrecta": {
        "Intercambiar dos filas": "Cambia el signo del determinante",
        "Fila o columna nula": "Hace que el determinante valga 0",
        "Transponer la matriz": "Mantiene el mismo valor: det(Aᵀ) = det(A)"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] Si det(A) = 5, ¿cuál es el valor numérico de det(Aᵀ)?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "5"
    }
  ],
  quiz: [
    {
      "pregunta": "¿Cuál es el determinante de la matriz [[4, 2], [1, 3]]?",
      "opciones": [
        "10",
        "14",
        "2",
        "6"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué ocurre con el determinante de una matriz cuadrada si se intercambian dos de sus filas?",
      "opciones": [
        "Cambia de signo",
        "Se duplica",
        "Se vuelve cero",
        "No cambia"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué indica que det(A) = 0 para una matriz cuadrada A?",
      "opciones": [
        "La matriz es singular (no invertible)",
        "La matriz es ortogonal",
        "La matriz es identidad",
        "Tiene inversa única"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "Si det(A) = 5, ¿cuánto vale det(Aᵀ)?",
      "opciones": [
        "A) 5",
        "B) -5",
        "C) 1/5"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si una matriz tiene una columna completa de ceros, su determinante es:",
      "opciones": [
        "A) 0",
        "B) 1",
        "C) Igual a la traza"
      ],
      "respuestaCorrecta": 0
    }
  ]
};
