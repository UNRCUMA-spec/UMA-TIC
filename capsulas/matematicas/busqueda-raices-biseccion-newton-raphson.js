export default {
  vista: "redisenada",
  titulo: "Búsqueda de Raíces: Método de Bisección vs Newton-Raphson",
  area: "Matemáticas y ciencias básicas",
  subarea: "Métodos Numéricos",
  duracion: "11 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/metodo-biseccion.jpeg",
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
    "Newton-Raphson",
    "Bisección",
    "Algoritmos",
    "Raíces",
    "TIC"
  ],
  competenciaTemaCentral: "Métodos Numéricos / Aproximación iterativa de raíces de ecuaciones no lineales f(x) = 0",
  objetivoAprendizaje: "Comparar la convergencia y requisitos de los métodos de Bisección y Newton-Raphson para aproximar soluciones de ecuaciones no lineales con tolerancia controlada en un lapso de 11 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/metodo-biseccion.jpeg"
        alt="Método de Bisecciones y búsqueda de raíces"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      Cuando una función continua <strong class="text-fuchsia-800">f(x) = 0</strong> no admite despeje algebraico exacto (como <code>e⁻ˣ - x = 0</code>, ecuaciones trascendentes como la de la imagen o polinomios de grado &gt; 4), los <strong class="text-violet-800">métodos numéricos</strong> generan sucesiones <code>{x₀, x₁, ..., xₙ}</code> que convergen a la raíz real <code>α</code>.
    </p>
    <p>
      Esto se logra mediante <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">métodos cerrados (acotamiento por cambio de signo)</span> o <span class="bg-cyan-100 text-cyan-900 font-semibold px-1.5 py-0.5 rounded border border-cyan-300">métodos abiertos (extrapolación mediante tangentes o secantes)</span>. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "oYdFn7gS3k0",
  videoTitulo: "Método de Bisección vs. Newton-Raphson | Explicación Visual y Comparación — SARAmatica",
  urlVideo: "https://www.youtube.com/embed/oYdFn7gS3k0?si=PaEnxUPryR6Z6b4G",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · Bisección · Newton-Raphson · Convergencia</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Búsqueda de Raíces: Método de Bisección vs Newton-Raphson
    </h3>
    <p class="font-mono text-xs sm:text-sm font-bold text-fuchsia-800 bg-fuchsia-50/80 inline-block px-3 py-1 rounded-lg border border-fuchsia-200">
      x<sub>n+1</sub> = x<sub>n</sub> - [ f(x<sub>n</sub>) / f'(x<sub>n</sub>) ]
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Fundamentos y Familias de Métodos
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>
          Cuando <strong>f(x) = 0</strong> no tiene despeje algebraico (por ejemplo, <em>e<sup>-x</sup> - x = 0</em> o polinomios de grado &gt; 4), se genera una sucesión <strong>{x<sub>0</sub>, x<sub>1</sub>, ..., x<sub>n</sub>}</strong> que se aproxima a la raíz real <strong>α</strong>:
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-3 rounded-lg border-2 border-cyan-300">
            <strong class="text-cyan-900 block mb-1">Métodos Cerrados (Acotamiento)</strong>
            Usan dos valores <code>[a, b]</code> donde <strong>f(a)·f(b) &lt; 0</strong> (Teorema de Bolzano). Son robustos y seguros, pero lentos.
          </div>
          <div class="bg-gradient-to-r from-fuchsia-50 to-violet-50 p-3 rounded-lg border-2 border-violet-300">
            <strong class="text-violet-900 block mb-1">Métodos Abiertos</strong>
            Parten de 1 o 2 puntos sin encerrar la raíz, extrapolando información local. Son muy rápidos, pero pueden diverger.
          </div>
        </div>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Bisección vs. Newton-Raphson
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white grid grid-cols-1 sm:grid-cols-2 gap-3 leading-relaxed">
        <div class="bg-fuchsia-50/50 p-3 rounded-lg border border-fuchsia-200 space-y-1.5">
          <strong class="text-fuchsia-800 block">Método de Bisección (Cerrado)</strong>
          <p>Calcula el punto medio <strong>c = (a + b) / 2</strong> y conserva la mitad con cambio de signo.</p>
          <p><strong>Velocidad:</strong> Convergencia lineal. Iteraciones: <em>n ≥ [ln(b-a) - ln(ε)] / ln(2)</em>.</p>
          <p><strong>Límite:</strong> No detecta raíces de multiplicidad par (ej. <em>f(x) = x²</em>).</p>
        </div>
        <div class="bg-violet-50/50 p-3 rounded-lg border border-violet-200 space-y-1.5">
          <strong class="text-violet-800 block">Newton-Raphson (Abierto)</strong>
          <p>Usa la recta tangente (Taylor de 1er orden) igualada a cero.</p>
          <p><strong>Velocidad:</strong> Convergencia cuadrática (duplica decimales exactos por paso).</p>
          <p><strong>Riesgo:</strong> Requiere <em>f'(x)</em>; si <em>f'(x<sub>n</sub>) ≈ 0</em> hay división por cero o divergencia.</p>
        </div>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Otros Métodos (Falsa Posición, Secante, Punto Fijo)
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
          <strong class="text-fuchsia-800">Falsa Posición (Cerrado):</strong> Une <code>(a, f(a))</code> y <code>(b, f(b))</code> con una secante. Mantiene acotamiento pero se estanca si hay alta curvatura.
        </div>
        <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
          <strong class="text-violet-800">Secante (Abierto):</strong> Usa <em>x<sub>n+1</sub> = x<sub>n</sub> - f(x<sub>n</sub>)·[(x<sub>n</sub> - x<sub>n-1</sub>)/(f(x<sub>n</sub>) - f(x<sub>n-1</sub>))]</em>. Evita derivadas (convergencia ≈ 1.618), requiere 2 puntos.
        </div>
        <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
          <strong class="text-cyan-800">Punto Fijo (Abierto):</strong> Reescribe <em>f(x) = 0</em> como <em>x = g(x)</em> e itera <em>x<sub>n+1</sub> = g(x<sub>n</sub>)</em>. Solo converge si <strong>|g'(x)| &lt; 1</strong>.
        </div>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-amber-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300">4</span>
          Criterios de Parada y Estrategia Híbrida
        </span>
        <i class="fas fa-chevron-down text-xs text-amber-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <ul class="space-y-1.5 list-disc pl-4">
          <li><strong class="text-fuchsia-800">Error relativo (ε<sub>s</sub>):</strong> Se detiene cuando <em>|(x<sub>n+1</sub> - x<sub>n</sub>) / x<sub>n+1</sub>| &lt; ε<sub>s</sub></em>.</li>
          <li><strong class="text-violet-800">Residuo cero (δ):</strong> Verifica <em>|f(x<sub>n+1</sub>)| &lt; δ</em> (complementa al anterior en curvas muy planas).</li>
          <li><strong class="text-cyan-800">Límite máximo:</strong> Salvaguarda (ej. <em>N<sub>max</sub> = 100</em>) para evitar bucles infinitos.</li>
        </ul>
        <div class="bg-amber-50 p-2.5 rounded-lg border border-amber-300 text-amber-900">
          <strong>En la práctica (SciPy / MATLAB):</strong> Se usan métodos híbridos (como <em>Brent</em>) que inician con Bisección por seguridad y cambian a Newton/Secante para acelerar la precisión.
        </div>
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
      <p>¿Qué condición inicial debe cumplirse en el intervalo <code>[a, b]</code> para garantizar al menos una raíz real antes de aplicar Bisección?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. La suma no garantiza cambio de signo.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">f(a) + f(b) = 0</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='¡Correcto! Por el Teorema de Bolzano, signos opuestos garantizan al menos una raíz.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-emerald-700'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">f(a) · f(b) &lt; 0</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. Bisección no usa derivadas.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">f'(a) = f'(b)</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. Si ambos son positivos no hay cambio de signo.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">f(a) &gt; 0 y f(b) &gt; 0</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 4) para ejecutar una iteración del <strong>Método de Bisección</strong>:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="4" data-ans="3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Evaluar el signo de <code>f(a)·f(c)</code> para elegir el subintervalo con cambio de signo.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="4" data-ans="1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Verificar que <code>f(a)·f(b) &lt; 0</code> en el intervalo inicial <code>[a, b]</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="4" data-ans="4" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Comprobar el criterio de parada (error relativo o residuo menor a la tolerancia).</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="4" data-ans="2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Calcular el punto medio <code>c = (a + b) / 2</code>.</span></div>
      </div>
      <button type="button" onclick="const inputs=[...this.previousElementSibling.querySelectorAll('input')]; const ok=inputs.every(i=>i.value===i.dataset.ans); this.nextElementSibling.textContent=ok?'¡Orden correcto (1, 2, 3, 4)!':'Revisa el orden e inténtalo de nuevo.'; this.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>En <strong>Newton-Raphson</strong>, si en una iteración <code>f'(xₙ) = 0</code>, el método converge automáticamente a la raíz exacta.</p>
      <div class="flex gap-2">
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. Ocurre división entre cero por tangente horizontal.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='¡Correcto! Si f\'(xₙ) = 0 se produce una división entre cero (tangente horizontal).'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-emerald-700'" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la característica correcta para cada método:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Bisección:</span>
          <select data-ans="a" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Método cerrado con convergencia lineal y punto medio c = (a+b)/2</option>
            <option value="b">Método abierto con convergencia cuadrática que usa la derivada f'(x)</option>
            <option value="c">Método abierto que evita derivadas usando dos puntos previos</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Newton-Raphson:</span>
          <select data-ans="b" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Método cerrado con convergencia lineal y punto medio c = (a+b)/2</option>
            <option value="b">Método abierto con convergencia cuadrática que usa la derivada f'(x)</option>
            <option value="c">Método abierto que evita derivadas usando dos puntos previos</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Secante:</span>
          <select data-ans="c" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Método cerrado con convergencia lineal y punto medio c = (a+b)/2</option>
            <option value="b">Método abierto con convergencia cuadrática que usa la derivada f'(x)</option>
            <option value="c">Método abierto que evita derivadas usando dos puntos previos</option>
          </select>
        </div>
      </div>
      <button type="button" onclick="const sels=[...this.previousElementSibling.querySelectorAll('select')]; const ok=sels.every(s=>s.value===s.dataset.ans); this.nextElementSibling.textContent=ok?'¡Excelente! Todas las columnas coinciden.':'Al menos una relación es incorrecta.'; this.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>En el método de Bisección, si el intervalo actual es <code>[2, 6]</code>, ¿cuál es el valor numérico del punto medio <code>c</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" placeholder="Escribe el número..." class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" onclick="const val=this.previousElementSibling.value.trim(); const ok=(val==='4'); this.parentElement.nextElementSibling.textContent=ok?'¡Correcto! c = (2 + 6) / 2 = 4.':'Inténtalo de nuevo (calcula (2 + 6) / 2).'; this.parentElement.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "¿Qué condición inicial debe cumplirse en el intervalo [a, b] para garantizar que existe al menos una raíz real antes de aplicar el método de Bisección?",
  opciones: [
    "f(a) + f(b) = 0",
    "f(a) · f(b) < 0 (cambio de signo en los extremos)",
    "f'(a) = f'(b)",
    "f(a) > 0 y f(b) > 0"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] ¿Qué condición inicial debe cumplirse en el intervalo [a, b] para garantizar que existe al menos una raíz real antes de aplicar el método de Bisección?",
      "opciones": [
        "f(a) + f(b) = 0",
        "f(a) · f(b) < 0 (cambio de signo en los extremos)",
        "f'(a) = f'(b)",
        "f(a) > 0 y f(b) > 0"
      ],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para ejecutar una iteración del Método de Bisección",
      "instrucciones": "Coloca en el orden correcto la secuencia de pasos.",
      "items": [
        { "id": "p3", "texto": "Evaluar el signo de f(a)·f(c) para elegir el subintervalo con cambio de signo." },
        { "id": "p1", "texto": "Verificar que f(a)·f(b) < 0 en el intervalo inicial [a, b]." },
        { "id": "p4", "texto": "Comprobar el criterio de parada (error relativo o residuo menor a la tolerancia)." },
        { "id": "p2", "texto": "Calcular el punto medio c = (a + b) / 2." }
      ],
      "respuestaCorrecta": ["p1", "p2", "p3", "p4"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] En Newton-Raphson, si en una iteración f'(xₙ) = 0, el método converge automáticamente a la raíz exacta.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada método numérico con su característica principal:",
      "pares": [
        { "concepto": "Bisección", "definicion": "Método cerrado con convergencia lineal y punto medio c = (a+b)/2." },
        { "concepto": "Newton-Raphson", "definicion": "Método abierto con convergencia cuadrática que usa la derivada f'(x)." },
        { "concepto": "Secante", "definicion": "Método abierto que evita derivadas usando dos puntos previos." }
      ],
      "respuestaCorrecta": {
        "Bisección": "Método cerrado con convergencia lineal y punto medio c = (a+b)/2.",
        "Newton-Raphson": "Método abierto con convergencia cuadrática que usa la derivada f'(x).",
        "Secante": "Método abierto que evita derivadas usando dos puntos previos."
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] En el método de Bisección, si el intervalo actual es [2, 6], ¿cuál es el valor numérico del punto medio c?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "4"
    }
  ],
  quiz: [
    {
      "pregunta": "¿Qué condición inicial debe cumplirse en el intervalo [a, b] para garantizar que existe al menos una raíz real antes de aplicar el método de Bisección?",
      "opciones": [
        "f(a) + f(b) = 0",
        "f(a) · f(b) < 0 (cambio de signo en los extremos)",
        "f'(a) = f'(b)",
        "f(a) > 0 y f(b) > 0"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Qué inconveniente numérico ocurre en el método de Newton-Raphson si en una iteración la derivada f'(xₙ) = 0?",
      "opciones": [
        "Se alcanza automáticamente la raíz exacta",
        "Se produce una división entre cero por tangente horizontal",
        "El método se transforma en bisección",
        "La convergencia se vuelve cúbica"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Qué orden de convergencia presenta el método de Newton-Raphson cuando se aproxima a raíces simples?",
      "opciones": [
        "Lineal",
        "Cuadrática",
        "Constante",
        "Logarítmica"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cómo se calcula el punto medio (c) que divide el intervalo [a, b] en cada iteración del método de Bisección?",
      "opciones": [
        "c = (b - a) / 2",
        "c = (a + b) / 2",
        "c = a · b",
        "c = f(a) / f(b)"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Qué desventaja analítica tiene el método de Newton-Raphson frente al método de Bisección?",
      "opciones": [
        "Requiere conocer y evaluar la derivada f'(x) en cada paso",
        "Siempre diverge si la función es un polinomio",
        "Solo funciona para ecuaciones lineales",
        "Necesita tres valores iniciales en lugar de uno"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "¿Por qué en la práctica se combinan Bisección y Newton-Raphson (métodos híbridos como Brent)?",
      "opciones": [
        "A) Para unir la seguridad de acotamiento con la rapidez cuadrática",
        "B) Porque Bisección solo funciona con números complejos",
        "C) Para evitar usar criterios de parada"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Cuál es la función del límite máximo de iteraciones (Nmax) en un algoritmo numérico?",
      "opciones": [
        "A) Evitar bucles infinitos si el método no converge",
        "B) Garantizar que f'(x) nunca sea cero",
        "C) Sustituir la condición inicial f(a)·f(b) < 0"
      ],
      "respuestaCorrecta": 0
    }
  ]
};
