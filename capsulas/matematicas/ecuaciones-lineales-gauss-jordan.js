export default {
  vista: "redisenada",
  titulo: "Micro-Álgebra: Resolución de Ecuaciones Lineales y Gauss-Jordan",
  area: "Matemáticas y ciencias básicas",
  subarea: "Álgebra",
  duracion: "10 min",
  nivel: "Básico",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/gauss-jordan.jpg",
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
    "Ecuaciones Lineales",
    "Matrices",
    "Gauss-Jordan",
    "TIC"
  ],
  competenciaTemaCentral: "Álgebra / Ecuaciones lineales (ax + b = c) y sistemas matriciales Ax = b",
  objetivoAprendizaje: "Identificar la estructura de ecuaciones y sistemas lineales, aplicar el principio de la balanza y operaciones elementales por renglón para despejar incógnitas y verificar resultados en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/gauss-jordan.jpg"
        alt="Método de Gauss y resolución de sistemas de ecuaciones lineales"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      El método de <strong class="text-fuchsia-800">Gauss-Jordan</strong> resuelve sistemas de ecuaciones lineales transformando su matriz aumentada hasta la forma escalonada reducida, permitiendo leer el valor de cada incógnita con precisión.
    </p>
    <p>
      Este enfoque de <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">Micro-Álgebra</span> se centra en aplicar operaciones elementales por renglón sin errores de signo. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "PQNVkfcXgyc",
  videoTitulo: "Domina GAUSS-JORDAN: Resuelve Sistemas de Ecuaciones FÁCILMENTE ✅",
  urlVideo: "https://youtu.be/PQNVkfcXgyc?si=stXhbuQ9OBPehfIT",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · Matriz [A | B] · FERF · Operaciones por Fila</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Micro-Álgebra: Resolución de Ecuaciones Lineales y Gauss-Jordan
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Domina el despeje lineal, la matriz aumentada y las tres operaciones elementales de fila para resolver sistemas sin errores.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Conceptos Fundamentales y Matriz FERF
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Un sistema lineal se representa mediante la matriz aumentada <strong>[A | B]</strong> y se busca llevar a la <strong>Forma Escalonada Reducida por Filas (FERF)</strong>:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          [ 1 &nbsp; 0 &nbsp; 0 &nbsp;|&nbsp; x ]<br/>
          [ 0 &nbsp; 1 &nbsp; 0 &nbsp;|&nbsp; y ]<br/>
          [ 0 &nbsp; 0 &nbsp; 1 &nbsp;|&nbsp; z ]
        </div>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Las 3 Operaciones Elementales de Fila
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
          <div class="bg-fuchsia-50/70 p-2.5 rounded-lg border border-fuchsia-200">
            <strong class="text-fuchsia-800 block">1. Intercambio</strong>
            <span class="font-mono text-xs font-bold text-slate-900">F<sub>i</sub> ↔ F<sub>j</sub></span><br/>
            <span class="text-[11px] text-slate-600">Intercambiar dos filas</span>
          </div>
          <div class="bg-violet-50/70 p-2.5 rounded-lg border border-violet-200">
            <strong class="text-violet-800 block">2. Escalamiento</strong>
            <span class="font-mono text-xs font-bold text-slate-900">k · F<sub>i</sub> → F<sub>i</sub> (k ≠ 0)</span><br/>
            <span class="text-[11px] text-slate-600">Multiplicar fila por k ≠ 0</span>
          </div>
          <div class="bg-cyan-50/70 p-2.5 rounded-lg border border-cyan-200">
            <strong class="text-cyan-800 block">3. Reemplazo</strong>
            <span class="font-mono text-xs font-bold text-slate-900">F<sub>i</sub> + k · F<sub>j</sub> → F<sub>i</sub></span><br/>
            <span class="text-[11px] text-slate-600">Sumar múltiplo de otra fila</span>
          </div>
        </div>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Algoritmo Columna por Columna
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ol class="list-decimal pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Pivote:</strong> Obtener un <code>1</code> en la posición diagonal de la columna actual (intercambiando filas si hace falta).</li>
          <li><strong class="text-violet-800">Ceros arriba y abajo:</strong> Eliminar los demás elementos de esa columna usando el pivote.</li>
          <li><strong class="text-cyan-800">Avanzar:</strong> Pasar a la siguiente columna de izquierda a derecha.</li>
        </ol>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-amber-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300">4</span>
          Trucos de Micro-Álgebra y Casos Especiales
        </span>
        <i class="fas fa-chevron-down text-xs text-amber-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong>Simplifica filas:</strong> Divide toda una fila entre un factor común antes de operar para trabajar con enteros pequeños.</li>
          <li><strong>Casos especiales:</strong> Una fila <code>[ 0 0 0 | k ]</code> con <code>k ≠ 0</code> indica inconsistencia (sin solución); una fila nula <code>[ 0 0 0 | 0 ]</code> indica dependencia (soluciones infinitas).</li>
        </ul>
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
      <p>¿Cuál es el valor de <code>x</code> en la ecuación lineal <code>3x - 5 = 10</code>?</p>
      <div class="grid grid-cols-2 gap-2">
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. 3(3) - 5 = 4 ≠ 10.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">x = 3</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='¡Correcto! 3x = 15 → x = 5.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-emerald-700'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">x = 5</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. Falta dividir 15 entre 3.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">x = 15</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. Al sumar 5 a 10 resulta 15.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">x = -5</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para resolver <code>4x + 8 = 20</code>:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-ans="3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Dividir entre <code>4</code> para obtener <code>x = 3</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-ans="1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Restar <code>8</code> en ambos miembros de la igualdad.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-ans="2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Simplificar la ecuación a <code>4x = 12</code>.</span></div>
      </div>
      <button type="button" onclick="const inputs=[...this.previousElementSibling.querySelectorAll('input')]; const ok=inputs.every(i=>i.value===i.dataset.ans); this.nextElementSibling.textContent=ok?'¡Orden correcto (1, 2, 3)!':'Revisa el orden e inténtalo de nuevo.'; this.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>En el método de <strong>Gauss-Jordan</strong>, al llegar a la forma escalonada reducida para un sistema con solución única, la matriz de coeficientes se convierte en la <strong>matriz identidad</strong>.</p>
      <div class="flex gap-2">
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='¡Correcto! La matriz identidad deja el valor de cada incógnita en la columna derecha.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-emerald-700'" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. En Gauss-Jordan se busca la matriz identidad en el bloque izquierdo.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la operación o caso correspondiente para cada expresión:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold font-mono">F<sub>i</sub> ↔ F<sub>j</sub>:</span>
          <select data-ans="a" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Intercambio de dos filas del sistema</option>
            <option value="b">Multiplicar una fila por escalar k ≠ 0</option>
            <option value="c">Sistema inconsistente (sin solución)</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold font-mono">k · F<sub>i</sub> → F<sub>i</sub>:</span>
          <select data-ans="b" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Intercambio de dos filas del sistema</option>
            <option value="b">Multiplicar una fila por escalar k ≠ 0</option>
            <option value="c">Sistema inconsistente (sin solución)</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold font-mono">[0 0 0 | k], k ≠ 0:</span>
          <select data-ans="c" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Intercambio de dos filas del sistema</option>
            <option value="b">Multiplicar una fila por escalar k ≠ 0</option>
            <option value="c">Sistema inconsistente (sin solución)</option>
          </select>
        </div>
      </div>
      <button type="button" onclick="const sels=[...this.previousElementSibling.querySelectorAll('select')]; const ok=sels.every(s=>s.value===s.dataset.ans); this.nextElementSibling.textContent=ok?'¡Excelente! Todas las relaciones coinciden.':'Al menos una relación es incorrecta.'; this.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>¿Cuál es el valor numérico de <code>x</code> en la ecuación <code>4x + 8 = 20</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" placeholder="Escribe el número..." class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" onclick="const val=this.previousElementSibling.value.trim(); const ok=(val==='3'); this.parentElement.nextElementSibling.textContent=ok?'¡Correcto! 4(3) + 8 = 20.':'Inténtalo de nuevo (4x = 12).'; this.parentElement.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "¿Cuál es el valor de x en la ecuación lineal 3x - 5 = 10?",
  opciones: [
    "x = 3",
    "x = 5",
    "x = 15",
    "x = -5"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] ¿Cuál es el valor de x en la ecuación lineal 3x - 5 = 10?",
      "opciones": [
        "x = 3",
        "x = 5",
        "x = 15",
        "x = -5"
      ],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para resolver 4x + 8 = 20",
      "instrucciones": "Coloca en orden la secuencia para despejar x.",
      "items": [
        { "id": "g3", "texto": "Dividir entre 4 para obtener x = 3." },
        { "id": "g1", "texto": "Restar 8 en ambos miembros de la igualdad." },
        { "id": "g2", "texto": "Simplificar la ecuación a 4x = 12." }
      ],
      "respuestaCorrecta": ["g1", "g2", "g3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] En el método de Gauss-Jordan, al llegar a la forma escalonada reducida para un sistema con solución única, la matriz de coeficientes se convierte en la matriz identidad.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada notación o caso con su significado:",
      "pares": [
        { "concepto": "Fᵢ ↔ Fⱼ", "definicion": "Intercambio de dos filas del sistema" },
        { "concepto": "k · Fᵢ → Fᵢ", "definicion": "Multiplicar una fila por escalar k ≠ 0" },
        { "concepto": "[0 0 0 | k], k ≠ 0", "definicion": "Sistema inconsistente (sin solución)" }
      ],
      "respuestaCorrecta": {
        "Fᵢ ↔ Fⱼ": "Intercambio de dos filas del sistema",
        "k · Fᵢ → Fᵢ": "Multiplicar una fila por escalar k ≠ 0",
        "[0 0 0 | k], k ≠ 0": "Sistema inconsistente (sin solución)"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] ¿Cuál es el valor numérico de x en la ecuación 4x + 8 = 20?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "3"
    }
  ],
  quiz: [
    {
      "pregunta": "¿Cuál es el valor de x en la ecuación lineal 3x - 5 = 10?",
      "opciones": [
        "x = 3",
        "x = 5",
        "x = 15",
        "x = -5"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "En el método de Gauss-Jordan, ¿qué forma adopta la matriz de coeficientes al finalizar cuando el sistema tiene solución única?",
      "opciones": [
        "Matriz nula",
        "Matriz identidad (I)",
        "Matriz triangular superior",
        "Matriz fila"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "Al resolver 4x + 8 = 20, ¿cuál es el primer paso lógico para aislar el término con x?",
      "opciones": [
        "Dividir todo entre 4",
        "Restar 8 en ambos lados",
        "Multiplicar por 20",
        "Sumar 8 en ambos lados"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cuál es el valor de x en la ecuación lineal 4x + 8 = 20?",
      "opciones": [
        "x = 2",
        "x = 3",
        "x = 5",
        "x = 7"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Qué operación elemental de fila permite intercambiar dos renglones sin alterar la solución del sistema?",
      "opciones": [
        "Escalamiento (k · Fi → Fi)",
        "Intercambio (Fi ↔ Fj)",
        "Reemplazo (Fi + k · Fj → Fi)",
        "Multiplicación por cero"
      ],
      "respuestaCorrecta": 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "Si una fila en la matriz aumentada queda como [0 0 0 | 7], el sistema es:",
      "opciones": [
        "A) Inconsistente (sin solución)",
        "B) De solución única",
        "C) Diagonal"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "En 3x - 5 = 10, al sumar 5 a ambos lados se obtiene:",
      "opciones": [
        "A) 3x = 15",
        "B) 3x = 5",
        "C) 3x = 2"
      ],
      "respuestaCorrecta": 0
    }
  ]
};
