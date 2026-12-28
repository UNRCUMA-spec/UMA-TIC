export default {
  vista: "redisenada",
  titulo: "Sistemas de Ecuaciones Lineales y Métodos de Resolución",
  area: "Matemáticas y ciencias básicas",
  subarea: "Álgebra",
  duracion: "12 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/sistemas-de-ecuaciones-lineales.jpg",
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
    "Sistemas Lineales",
    "Sustitución",
    "Igualación",
    "Reducción",
    "Eliminación Gaussiana",
    "TIC"
  ],
  competenciaTemaCentral: "Álgebra / Modelado y resolución de sistemas de ecuaciones lineales en problemas con múltiples variables interdependientes",
  objetivoAprendizaje: "Comprender qué es un sistema de ecuaciones lineales, clasificar sus posibles soluciones y aplicar los métodos algebraicos y matriciales (sustitución, igualación, reducción y eliminación gaussiana) para resolver problemas reales del ámbito de las TIC.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/sistemas-de-ecuaciones-lineales.jpg"
        alt="Sistemas de ecuaciones lineales y métodos de resolución"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      En nuestra formación en <strong class="text-fuchsia-800">Licenciatura en TIC</strong>, rara vez resolvemos problemas con una sola variable aislada: el ancho de banda de una red, el balanceo de carga entre servidores, el consumo energético de un centro de datos o el cálculo de costos de licencias en la nube son escenarios donde <strong class="text-violet-800">múltiples variables dependen entre sí</strong>.
    </p>
    <p>
      Un <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">sistema de ecuaciones lineales</span> agrupa dos o más ecuaciones de primer grado que comparten incógnitas y deben cumplirse de forma simultánea. Revisa los acordeones desplegables y completa los 5 retos interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "P_NBQQzM1UU",
  videoTitulo: "SISTEMAS DE ECUACIONES - LOS 3 MÉTODOS EXPLICADOS!",
  urlVideo: "https://www.youtube.com/embed/P_NBQQzM1UU",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · Sistemas 2×2 y 3×3 · Métodos Algebraicos · TIC</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Sistemas de Ecuaciones Lineales y Métodos de Resolución
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Aprende a modelar problemas con variables interdependientes y a elegir el método más eficiente para encontrar su solución.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          ¿Qué es un Sistema de Ecuaciones Lineales y para qué sirve?
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>
          Un sistema de ecuaciones lineales es un conjunto de <strong>m ecuaciones</strong> lineales (de primer grado, es decir, sin exponentes distintos de 1 ni productos entre incógnitas) con <strong>n variables o incógnitas</strong>. Resolver el sistema significa encontrar los valores exactos de cada incógnita que satisfacen <em>todas</em> las ecuaciones al mismo tiempo.
        </p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          a₁x + b₁y = c₁<br/>
          a₂x + b₂y = c₂
        </div>
        <p>
          Desde la perspectiva de las <strong>Tecnologías de la Información y Comunicación</strong>, estos sistemas son la base de muchísimas herramientas: desde gráficos por computadora y procesamiento de imágenes hasta redes de sensores, criptografía y algoritmos de aprendizaje automático (<em>Machine Learning</em>). Cuando un ingeniero distribuye solicitudes entre dos servidores virtuales con distintas capacidades de memoria y CPU, está planteando y resolviendo un sistema de ecuaciones lineales.
        </p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Clasificación según el tipo de solución
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>
          Geométricamente, en un sistema de dos variables (2×2), cada ecuación representa una línea recta en el plano cartesiano. Dependiendo de cómo se comporten esas rectas, existen tres escenarios posibles:
        </p>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Sistema compatible determinado (solución única):</strong> Las dos rectas se cruzan en un único punto <code>(x, y)</code>. Es el caso ideal cuando se busca una configuración exacta de recursos.</li>
          <li><strong class="text-violet-800">Sistema compatible indeterminado (infinitas soluciones):</strong> Ambas ecuaciones representan la misma recta superpuesta, lo que significa que una ecuación es múltiplo de la otra y existen infinitas combinaciones válidas.</li>
          <li><strong class="text-cyan-800">Sistema incompatible (sin solución):</strong> Las rectas son paralelas y nunca se intersecan. En un problema de software o redes, esto suele indicar restricciones contradictorias que no pueden cumplirse simultáneamente.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Métodos algebraicos de resolución (2×2)
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <ul class="list-disc pl-4 space-y-2">
          <li><strong class="text-fuchsia-800">Método de sustitución:</strong> Consiste en despejar una de las incógnitas en una ecuación y reemplazar esa expresión en la otra ecuación. De este modo, el sistema se reduce a una sola ecuación con una incógnita. Es muy práctico cuando alguna variable ya tiene coeficiente 1 o -1.</li>
          <li><strong class="text-violet-800">Método de igualación:</strong> Se despeja la <em>misma</em> incógnita en ambas ecuaciones y después se igualan las dos expresiones resultantes. Funciona muy bien cuando la misma variable aparece fácil de aislar en las dos igualdades.</li>
          <li><strong class="text-cyan-800">Método de reducción (suma y resta):</strong> Se multiplican una o ambas ecuaciones por constantes adecuadas para que los coeficientes de una misma variable queden con igual magnitud pero signos opuestos. Al sumar ambas ecuaciones, esa variable se elimina de inmediato.</li>
          <li><strong class="text-amber-800">Método gráfico:</strong> Se despeja <code>y</code> en cada ecuación para trazar ambas rectas en el plano cartesiano y ubicar visualmente su punto de intersección. Aunque es excelente para intuir el comportamiento del sistema, pierde precisión cuando las soluciones son fracciones o decimales complejos.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-amber-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300">4</span>
          Métodos matriciales y ejemplo práctico en TIC
        </span>
        <i class="fas fa-chevron-down text-xs text-amber-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>
          Cuando el sistema crece a 3, 10 o miles de variables (como en simulaciones de red o modelos de datos), los métodos manuales de 2×2 se vuelven lentos. En computación representamos el sistema en forma matricial <code>A · X = B</code> y aplicamos:
        </p>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Eliminación Gaussiana y Gauss-Jordan:</strong> Transforma la matriz aumentada mediante operaciones elementales por fila hasta obtener una matriz escalonada (o identidad), permitiendo programar la solución en Python, C++ o MATLAB de forma sistemática.</li>
          <li><strong class="text-violet-800">Regla de Cramer:</strong> Utiliza determinantes para despejar directamente cada incógnita siempre que <code>det(A) ≠ 0</code>.</li>
        </ul>
        <div class="bg-gradient-to-r from-fuchsia-50 to-cyan-50 p-2.5 rounded-lg border border-violet-300 space-y-1">
          <p class="font-semibold text-slate-900">Ejemplo rápido (servidores en la nube):</p>
          <p>
            Se contratan <strong>x</strong> servidores tipo A y <strong>y</strong> servidores tipo B. En total hay 10 servidores (<code>x + y = 10</code>) y, si el tipo A cuesta 2 créditos y el tipo B cuesta 1 crédito con un presupuesto de 14 créditos (<code>2x + y = 14</code>), al restar la primera ecuación de la segunda (reducción) obtenemos <code>x = 4</code> y, al sustituir, <code>y = 6</code>.
          </p>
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
      <p>Dado el sistema <code>x + y = 10</code> y <code>x - y = 2</code> (peticiones/seg en dos nodos), ¿cuál es la solución <code>(x, y)</code>?</p>
      <div class="grid grid-cols-2 gap-2">
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='¡Correcto! 6+4=10 y 6-4=2.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-emerald-700'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">(6, 4)</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. Revisa la resta x - y.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">(5, 5)</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. En este caso x - y daría -2.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">(4, 6)</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. 8 - 2 = 6, no 2.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">(8, 2)</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 4) para resolver un sistema 2×2 por <strong>sustitución</strong>:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="4" data-ans="3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Resolver la ecuación resultante de una sola incógnita.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="4" data-ans="1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Despejar una variable en cualquiera de las dos ecuaciones.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="4" data-ans="4" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Sustituir el valor encontrado para hallar la otra variable.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="4" data-ans="2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Reemplazar la expresión despejada en la segunda ecuación.</span></div>
      </div>
      <button type="button" onclick="const inputs=[...this.previousElementSibling.querySelectorAll('input')]; const ok=inputs.every(i=>i.value===i.dataset.ans); this.nextElementSibling.textContent=ok?'¡Orden correcto (1, 2, 3, 4)!':'Revisa el orden e inténtalo de nuevo.'; this.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Un sistema de ecuaciones lineales <strong>compatible indeterminado</strong> tiene exactamente una solución única.</p>
      <div class="flex gap-2">
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. Ese es el compatible determinado.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='¡Correcto! El compatible indeterminado tiene infinitas soluciones.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-emerald-700'" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la definición correcta para cada método:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Reducción:</span>
          <select data-ans="a" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Iguala coeficientes opuestos para eliminar una variable al sumar</option>
            <option value="b">Despeja la misma variable en ambas ecuaciones e iguala</option>
            <option value="c">Usa determinantes cuando det(A) ≠ 0</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Igualación:</span>
          <select data-ans="b" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Iguala coeficientes opuestos para eliminar una variable al sumar</option>
            <option value="b">Despeja la misma variable en ambas ecuaciones e iguala</option>
            <option value="c">Usa determinantes cuando det(A) ≠ 0</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Regla de Cramer:</span>
          <select data-ans="c" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Iguala coeficientes opuestos para eliminar una variable al sumar</option>
            <option value="b">Despeja la misma variable en ambas ecuaciones e iguala</option>
            <option value="c">Usa determinantes cuando det(A) ≠ 0</option>
          </select>
        </div>
      </div>
      <button type="button" onclick="const sels=[...this.previousElementSibling.querySelectorAll('select')]; const ok=sels.every(s=>s.value===s.dataset.ans); this.nextElementSibling.textContent=ok?'¡Excelente! Todas las columnas coinciden.':'Al menos una relación es incorrecta.'; this.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>En el sistema <code>2x + y = 14</code> y <code>x + y = 10</code>, si ya sabemos que <code>x = 4</code>, ¿cuál es el valor de <code>y</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" placeholder="Escribe el número..." class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" onclick="const val=this.previousElementSibling.value.trim(); const ok=(val==='6'); this.parentElement.nextElementSibling.textContent=ok?'¡Correcto! 4 + 6 = 10 y 2(4) + 6 = 14.':'Inténtalo de nuevo (despeja y en x + y = 10).'; this.parentElement.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "Dado el sistema x + y = 10 y x - y = 2 (donde x y y representan peticiones por segundo en dos nodos), ¿cuál es la solución (x, y)?",
  opciones: [
    "(6, 4)",
    "(5, 5)",
    "(4, 6)",
    "(8, 2)"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] Dado el sistema x + y = 10 y x - y = 2 (donde x y y representan peticiones por segundo en dos nodos), ¿cuál es la solución (x, y)?",
      "opciones": [
        "(6, 4)",
        "(5, 5)",
        "(4, 6)",
        "(8, 2)"
      ],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos del método de sustitución",
      "instrucciones": "Coloca en el orden correcto la secuencia para resolver un sistema 2×2 por sustitución.",
      "items": [
        { "id": "p3", "texto": "Resolver la ecuación resultante de una sola incógnita." },
        { "id": "p1", "texto": "Despejar una variable en cualquiera de las dos ecuaciones." },
        { "id": "p4", "texto": "Sustituir el valor encontrado en la expresión despejada para hallar la otra variable." },
        { "id": "p2", "texto": "Reemplazar la expresión despejada en la segunda ecuación." }
      ],
      "respuestaCorrecta": ["p1", "p2", "p3", "p4"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Un sistema de ecuaciones lineales compatible indeterminado tiene exactamente una solución única.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada método de resolución con su característica principal:",
      "pares": [
        { "concepto": "Reducción (suma y resta)", "definicion": "Iguala coeficientes con signos opuestos para eliminar una variable al sumar." },
        { "concepto": "Igualación", "definicion": "Despeja la misma incógnita en ambas ecuaciones e iguala sus expresiones." },
        { "concepto": "Eliminación Gaussiana", "definicion": "Usa operaciones por fila en una matriz aumentada para sistemas grandes." },
        { "concepto": "Regla de Cramer", "definicion": "Emplea determinantes cuando det(A) ≠ 0." }
      ],
      "respuestaCorrecta": {
        "Reducción (suma y resta)": "Iguala coeficientes con signos opuestos para eliminar una variable al sumar.",
        "Igualación": "Despeja la misma incógnita en ambas ecuaciones e iguala sus expresiones.",
        "Eliminación Gaussiana": "Usa operaciones por fila en una matriz aumentada para sistemas grandes.",
        "Regla de Cramer": "Emplea determinantes cuando det(A) ≠ 0."
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] En el sistema 2x + y = 14 y x + y = 10, si ya sabemos que x = 4, ¿cuál es el valor numérico de y?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "6"
    }
  ],
  quiz: [
    {
      "pregunta": "Dado el sistema x + y = 10 y x - y = 2, ¿cuál es la solución (x, y)?",
      "opciones": ["(6, 4)", "(5, 5)", "(4, 6)", "(8, 2)"],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Un sistema incompatible (rectas paralelas) se caracteriza por tener:",
      "opciones": ["Ninguna solución", "Solución única", "Infinitas soluciones", "Dos soluciones"],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué método es más adecuado para resolver en código un sistema de 50 ecuaciones y 50 incógnitas?",
      "opciones": ["Eliminación Gaussiana", "Método gráfico", "Sustitución manual", "Igualación manual"],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "Si al resolver un sistema por reducción llegas a 0 = 5, el sistema es:",
      "opciones": ["A) Incompatible (sin solución)", "B) Compatible determinado", "C) Compatible indeterminado"],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "En la forma matricial A · X = B, la matriz A contiene:",
      "opciones": ["A) Los coeficientes de las incógnitas", "B) Solo los términos independientes", "C) Los exponentes de las variables"],
      "respuestaCorrecta": 0
    }
  ]
};
