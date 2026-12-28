export default {
  vista: "redisenada",
  titulo: "Combinatoria: Permutaciones, Variaciones y Combinaciones",
  area: "Matemáticas y ciencias básicas",
  subarea: "Matemáticas Discretas",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/combinatoria-permuta.jpeg",
  temaColor: {
    "primario": "fuchsia",
    "secundario": "violet",
    "acento": "cyan",
    "destacado": "amber",
    "gradienteFondo": "from-fuchsia-50 via-violet-50 to-cyan-50",
    "bordePrincipal": "border-fuchsia-400"
  },
  tags: [
    "Matemáticas Discretas",
    "Combinatoria",
    "Permutaciones",
    "Combinaciones",
    "Conteo",
    "TIC"
  ],
  competenciaTemaCentral: "Matemáticas Discretas / Técnicas de conteo, permutaciones y combinaciones",
  objetivoAprendizaje: "Elegir entre permutación y combinación según la relevancia del orden y calcular el número de configuraciones discretas en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/combinatoria-permuta.jpeg"
        alt="Permutación y Combinación: fórmulas y diferencias"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      En <strong class="text-fuchsia-800">combinatoria</strong> y <strong class="text-violet-800">Matemáticas Discretas</strong>, contar arreglos sin enumerarlos uno por uno es esencial para estimar complejidad, espacios de búsqueda, combinaciones de parámetros o probabilidades discretas en TIC.
    </p>
    <p>
      La clave está en responder dos preguntas: <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">¿importa el orden?</span> y <span class="bg-cyan-100 text-cyan-900 font-semibold px-1.5 py-0.5 rounded border border-cyan-300">¿se repiten elementos?</span>. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "DhOeAPRXGxM",
  videoTitulo: "Diferencia entre permutaciones y combinaciones #julioprofe",
  urlVideo: "https://www.youtube.com/embed/DhOeAPRXGxM",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · P(n, r) · C(n, r) · Orden vs Selección</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Combinatoria: Permutaciones, Variaciones y Combinaciones
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Aprende cuándo aplicar permutaciones o combinaciones en problemas de conteo discreto y estimación de casos.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Permutaciones (El Orden Sí Importa)
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>
          Es el ordenamiento de todos o algunos de <strong>n</strong> elementos tomando <strong>r</strong> a la vez donde <strong class="text-fuchsia-800">cambiar el orden produce una secuencia distinta</strong> (por ejemplo, claves, códigos de acceso, turnos o filas).
        </p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          P(n, r) = n! / (n - r)!
        </div>
        <p>
          Si se ordenan los <code>n</code> elementos completos (<code>r = n</code>) sin repetición, el total es <code>n!</code> (recordando que <code>0! = 1</code>).
        </p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Combinaciones (El Orden No Importa)
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>
          Es la selección de <strong>r</strong> elementos a partir de <strong>n</strong> donde <strong class="text-violet-800">solo importa qué elementos forman el grupo</strong> y no el orden en que fueron elegidos (por ejemplo, seleccionar un equipo de trabajo, un comité o un subconjunto de pruebas).
        </p>
        <div class="bg-gradient-to-r from-fuchsia-50 to-cyan-50 p-2.5 rounded-lg border-2 border-violet-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          C(n, r) = n! / [ r! · (n - r)! ]
        </div>
        <p>
          Como cada grupo de <code>r</code> elementos puede ordenarse de <code>r!</code> formas distintas, se divide <code>P(n, r)</code> entre <code>r!</code> para eliminar duplicados por orden.
        </p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Regla práctica para decidir y factoriales
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">¿Cambia el resultado si permutas los elementos?</strong> Si sí cambia (como un PIN o un podio), usa <code>P(n, r)</code>; si es el mismo grupo (como elegir 2 integrantes de 5), usa <code>C(n, r)</code>.</li>
          <li><strong class="text-violet-800">Simplificación de factoriales:</strong> Cancela factores comunes entre numerador y denominador antes de multiplicar para evitar números enormes o desbordamientos.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-amber-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300">4</span>
          Ejemplo aplicado en TIC
        </span>
        <i class="fas fa-chevron-down text-xs text-amber-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>
          Supón que tienes <strong>5</strong> módulos de software y quieres armar un lote de <strong>2</strong> módulos para revisar juntos sin importar el orden: aplicas <code>C(5, 2) = 5! / (2! · 3!) = (5 × 4) / 2 = 10</code> pares posibles. En cambio, si asignas el orden de ejecución (primero y segundo), hay <code>P(5, 2) = 5 × 4 = 20</code> secuencias.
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
      <p>¿En qué situación conviene usar una <strong>combinación</strong> en lugar de una permutación?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='¡Correcto! En las combinaciones el orden de selección no importa.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-emerald-700'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Cuando el orden de selección no importa</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. Cuando el orden importa se usa permutación.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Cuando siempre importa el orden</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. Revisa el papel del orden en el conteo.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Cuando n es igual a cero</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. Ordenar letras en una palabra depende del orden.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Cuando se ordenan letras en una palabra</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para resolver un problema de conteo:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-ans="3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Sustituir <code>n</code> y <code>r</code> en la fórmula correspondiente y simplificar factoriales.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-ans="1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Identificar el total de elementos disponibles (<code>n</code>) y cuántos se eligen (<code>r</code>).</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-ans="2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Determinar si importa el orden y si se permiten repeticiones.</span></div>
      </div>
      <button type="button" onclick="const inputs=[...this.previousElementSibling.querySelectorAll('input')]; const ok=inputs.every(i=>i.value===i.dataset.ans); this.nextElementSibling.textContent=ok?'¡Orden correcto (1, 2, 3)!':'Revisa el orden e inténtalo de nuevo.'; this.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>En combinatoria, el factorial de cero (<code>0!</code>) es igual a <code>1</code>.</p>
      <div class="flex gap-2">
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='¡Correcto! Por convención matemática, 0! = 1.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-emerald-700'" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. Por definición/convención, 0! vale 1.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la fórmula o regla correspondiente a cada concepto:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Permutación P(n, r):</span>
          <select data-ans="a" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">n! / (n - r)! donde el orden sí importa</option>
            <option value="b">n! / [r!(n - r)!] donde el orden no importa</option>
            <option value="c">Igual a 1 por convención en combinatoria</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Combinación C(n, r):</span>
          <select data-ans="b" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">n! / (n - r)! donde el orden sí importa</option>
            <option value="b">n! / [r!(n - r)!] donde el orden no importa</option>
            <option value="c">Igual a 1 por convención en combinatoria</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Factorial 0!:</span>
          <select data-ans="c" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">n! / (n - r)! donde el orden sí importa</option>
            <option value="b">n! / [r!(n - r)!] donde el orden no importa</option>
            <option value="c">Igual a 1 por convención en combinatoria</option>
          </select>
        </div>
      </div>
      <button type="button" onclick="const sels=[...this.previousElementSibling.querySelectorAll('select')]; const ok=sels.every(s=>s.value===s.dataset.ans); this.nextElementSibling.textContent=ok?'¡Excelente! Todas las relaciones coinciden.':'Al menos una relación es incorrecta.'; this.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>¿De cuántas formas se pueden elegir <code>2</code> integrantes de un equipo de <code>5</code> personas sin importar el orden?</p>
      <div class="flex items-center gap-2">
        <input type="text" placeholder="Escribe el número..." class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" onclick="const val=this.previousElementSibling.value.trim(); const ok=(val==='10'); this.parentElement.nextElementSibling.textContent=ok?'¡Correcto! C(5, 2) = (5 × 4) / 2 = 10.':'Inténtalo de nuevo (calcula C(5, 2) = 10).'; this.parentElement.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "¿En qué situación conviene usar una combinación en lugar de una permutación?",
  opciones: [
    "Cuando el orden de selección no importa",
    "Cuando siempre importa el orden",
    "Cuando n es igual a cero",
    "Cuando se ordenan letras en una palabra"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] ¿En qué situación conviene usar una combinación en lugar de una permutación?",
      "opciones": [
        "Cuando el orden de selección no importa",
        "Cuando siempre importa el orden",
        "Cuando n es igual a cero",
        "Cuando se ordenan letras en una palabra"
      ],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para resolver un problema de conteo",
      "instrucciones": "Ordena el análisis antes de aplicar la fórmula combinatoria.",
      "items": [
        { "id": "p3", "texto": "Sustituir n y r en la fórmula correspondiente y simplificar factoriales." },
        { "id": "p1", "texto": "Identificar el total de elementos disponibles (n) y cuántos se eligen (r)." },
        { "id": "p2", "texto": "Determinar si importa el orden y si se permiten repeticiones." }
      ],
      "respuestaCorrecta": ["p1", "p2", "p3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] En combinatoria, el factorial de cero (0!) es igual a 1.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada concepto con su definición o fórmula:",
      "pares": [
        { "concepto": "Permutación P(n, r)", "definicion": "n! / (n - r)! donde el orden sí importa" },
        { "concepto": "Combinación C(n, r)", "definicion": "n! / [r!(n - r)!] donde el orden no importa" },
        { "concepto": "Factorial 0!", "definicion": "Igual a 1 por convención en combinatoria" }
      ],
      "respuestaCorrecta": {
        "Permutación P(n, r)": "n! / (n - r)! donde el orden sí importa",
        "Combinación C(n, r)": "n! / [r!(n - r)!] donde el orden no importa",
        "Factorial 0!": "Igual a 1 por convención en combinatoria"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] ¿De cuántas formas se pueden elegir 2 integrantes de un equipo de 5 personas sin importar el orden?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "10"
    }
  ],
  quiz: [
    {
      "pregunta": "¿En qué situación conviene usar una combinación en lugar de una permutación?",
      "opciones": [
        "Cuando el orden de selección no importa",
        "Cuando siempre importa el orden",
        "Cuando n es igual a cero",
        "Cuando se ordenan letras en una palabra"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿De cuántas formas se pueden elegir 2 integrantes de un equipo de 5 personas sin importar el orden?",
      "opciones": [
        "10",
        "20",
        "5",
        "25"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿A qué equivale 0! (cero factorial) en combinatoria?",
      "opciones": [
        "1",
        "0",
        "Infinito",
        "No está definido"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "Si importa el orden al formar códigos de 3 dígitos distintos con 4 cifras, usamos:",
      "opciones": [
        "A) Permutación / variación",
        "B) Combinación",
        "C) Unión de conjuntos"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Entre C(n, r) y P(n, r) sin repetición, ¿cuál es menor o igual?",
      "opciones": [
        "A) C(n, r)",
        "B) P(n, r)",
        "C) Son siempre iguales"
      ],
      "respuestaCorrecta": 0
    }
  ]
};
