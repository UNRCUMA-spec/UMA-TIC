export default {
  vista: "redisenada",
  titulo: "Método de Euler para Ecuaciones Diferenciales Ordinarias",
  area: "Matemáticas y ciencias básicas",
  subarea: "Métodos Numéricos",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/metodo-euler.jpg",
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
    "Método de Euler",
    "Ecuaciones Diferenciales",
    "Paso h",
    "Simulación",
    "TIC"
  ],
  competenciaTemaCentral: "Métodos Numéricos / Aproximación numérica de problemas de valor inicial mediante el método de Euler",
  objetivoAprendizaje: "Aplicar la fórmula iterativa y_{n+1} = y_n + h·f(x_n, y_n) para aproximar soluciones de ecuaciones diferenciales de primer orden en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/metodo-euler.jpg"
        alt="Gráfica del método de Euler comparando solución aproximada w y solución exacta y con paso h"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      El <strong class="text-fuchsia-800">método de Euler</strong> aproxima la solución de una ecuación diferencial <code>dy/dx = f(x, y)</code> con condición inicial <code>y(x₀) = y₀</code> avanzando paso a paso con tamaño <code>h</code>.
    </p>
    <p>
      En cada paso usa la pendiente local <code>f(xₙ, yₙ)</code> como aproximación constante en el intervalo; un <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">paso h más pequeño</span> reduce el error de truncamiento pero exige más iteraciones. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "PXdjSYPYLZ4",
  videoTitulo: "Método de Euler | Ecuaciones Diferenciales |Métodos Numéricos | Parte 1",
  urlVideo: "https://www.youtube.com/embed/PXdjSYPYLZ4",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · yₙ₊₁ = yₙ + h·f(xₙ, yₙ) · Paso h</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Método de Euler para Ecuaciones Diferenciales Ordinarias
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Avanza iterativamente desde la condición inicial y analiza el efecto del tamaño de paso h.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Ecuación Iterativa de Euler
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          y_{n+1} = y_n + h · f(x_n, y_n)
        </div>
        <p>Actualiza <code>x_{n+1} = x_n + h</code> en cada paso partiendo de la condición inicial <code>(x₀, y₀)</code>.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Tamaño de Paso y Precisión
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>El error global del método de Euler es de orden <code>O(h)</code>; disminuir <code>h</code> mejora la aproximación a la curva exacta, pero incrementa el número de operaciones.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Problema de Valor Inicial (PVI)
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <p>Requiere tanto la ecuación diferencial <code>y' = f(x, y)</code> como un punto inicial conocido <code>y(x₀) = y₀</code> para anclar la primera iteración.</p>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="metodo-euler">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>¿Cuál es la fórmula recursiva del método de Euler para <code>y' = f(x, y)</code>?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! La fórmula de Euler es y_{n+1} = y_n + h · f(x_n, y_n)." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">y_{n+1} = y_n + h · f(x_n, y_n)</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. En Euler se suma + h · f(x_n, y_n) a partir de y_n." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">y_{n+1} = y_n - h · f(x_n, y_n)</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. Se multiplica por h, no se divide." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">y_{n+1} = f(x_n, y_n) / h</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. Se evalúa f(x_n, y_n) y se multiplica por el paso h." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">y_{n+1} = y_n + f'(x_n)</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para ejecutar el método de Euler:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="eu3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Actualizar <code>y_{n+1} = y_n + h·f(x_n, y_n)</code> y <code>x_{n+1} = x_n + h</code> hasta llegar al destino.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="eu1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Registrar la condición inicial <code>(x₀, y₀)</code> y el tamaño de paso <code>h</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="eu2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Evaluar la pendiente <code>f(x_n, y_n)</code> en el punto actual.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>En cada iteración del método de Euler, la variable independiente avanza mediante <code>x_{n+1} = x_n + h</code>.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Cada paso desplaza x en una magnitud igual al tamaño de paso h." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. En cada iteración x aumenta sumando h: x_{n+1} = x_n + h." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la descripción o regla correspondiente a cada elemento del método de Euler:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Condición inicial (x₀, y₀):</span>
          <select data-concepto="Condición inicial" data-ans="a" aria-label="Relacionar condición inicial" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Punto de partida indispensable</option>
            <option value="b">Tamaño de paso entre nodos</option>
            <option value="c">Pendiente local en (x_n, y_n)</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Parámetro h:</span>
          <select data-concepto="Parámetro h" data-ans="b" aria-label="Relacionar parámetro h" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Punto de partida indispensable</option>
            <option value="b">Tamaño de paso entre nodos</option>
            <option value="c">Pendiente local en (x_n, y_n)</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">f(x_n, y_n):</span>
          <select data-concepto="f(x_n, y_n)" data-ans="c" aria-label="Relacionar pendiente f(x_n, y_n)" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Punto de partida indispensable</option>
            <option value="b">Tamaño de paso entre nodos</option>
            <option value="c">Pendiente local en (x_n, y_n)</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Si <code>y₀ = 2</code>, <code>h = 0.5</code> y <code>f(x₀, y₀) = 3</code>, ¿cuánto vale <code>y₁</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="3.5" placeholder="Ej. 3.5" aria-label="Valor de y1" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! y₁ = 2 + 0.5 × 3 = 3.5." data-err="Inténtalo de nuevo (calcula 2 + 0.5 * 3)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "¿Cuál es la fórmula recursiva del método de Euler para y' = f(x, y)?",
  opciones: [
    "y_{n+1} = y_n + h · f(x_n, y_n)",
    "y_{n+1} = y_n - h · f(x_n, y_n)",
    "y_{n+1} = f(x_n, y_n) / h",
    "y_{n+1} = y_n + f'(x_n)"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] ¿Cuál es la fórmula recursiva del método de Euler para y' = f(x, y)?",
      "opciones": [
        "y_{n+1} = y_n + h · f(x_n, y_n)",
        "y_{n+1} = y_n - h · f(x_n, y_n)",
        "y_{n+1} = f(x_n, y_n) / h",
        "y_{n+1} = y_n + f'(x_n)"
      ],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos del método de Euler",
      "instrucciones": "Ordena la ejecución iterativa de Euler.",
      "items": [
        { "id": "eu3", "texto": "Actualizar y_{n+1} = y_n + h·f(x_n, y_n) y x_{n+1} = x_n + h hasta llegar al destino." },
        { "id": "eu1", "texto": "Registrar la condición inicial (x₀, y₀) y el tamaño de paso h." },
        { "id": "eu2", "texto": "Evaluar la pendiente f(x_n, y_n) en el punto actual." }
      ],
      "respuestaCorrecta": ["eu1", "eu2", "eu3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] En cada iteración, la variable independiente avanza mediante x_{n+1} = x_n + h.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada concepto con su función en el método de Euler:",
      "pares": [
        { "concepto": "Condición inicial", "definicion": "Punto de partida indispensable" },
        { "concepto": "Parámetro h", "definicion": "Tamaño de paso entre nodos" },
        { "concepto": "f(x_n, y_n)", "definicion": "Pendiente local en (x_n, y_n)" }
      ],
      "respuestaCorrecta": {
        "Condición inicial": "Punto de partida indispensable",
        "Parámetro h": "Tamaño de paso entre nodos",
        "f(x_n, y_n)": "Pendiente local en (x_n, y_n)"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] Si y₀ = 2, h = 0.5 y f(x₀, y₀) = 3, ¿cuánto vale y₁?",
      "placeholder": "Escribe 3.5...",
      "respuestaCorrecta": "3.5"
    }
  ],
  quiz: [
    {
      "pregunta": "¿Cuál es la fórmula recursiva del método de Euler para y' = f(x, y)?",
      "opciones": [
        "y_{n+1} = y_n + h · f(x_n, y_n)",
        "y_{n+1} = y_n - h · f(x_n, y_n)",
        "y_{n+1} = f(x_n, y_n) / h",
        "y_{n+1} = y_n + f'(x_n)"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué dato inicial es indispensable para arrancar el método de Euler?",
      "opciones": [
        "La condición inicial (x₀, y₀)",
        "La segunda derivada en todo el dominio",
        "La solución analítica cerrada",
        "Una matriz jacobiana"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "En cada iteración, ¿cómo avanza la variable independiente x?",
      "opciones": [
        "x_{n+1} = x_n + h",
        "x_{n+1} = x_n · h",
        "x_{n+1} = y_n + h",
        "Permanece fija en x₀"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si y(0) = 2, h = 0.5 y f(0, 2) = 3, ¿cuánto vale y₁?",
      "opciones": [
        "3.5",
        "5.0",
        "2.5",
        "1.5"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué representa h en el método de Euler?",
      "opciones": [
        "El tamaño de paso",
        "El orden de la ecuación",
        "La constante de integración",
        "El error absoluto"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "Si y(0) = 2, h = 0.5 y f(0, 2) = 3, ¿cuánto vale y₁?",
      "opciones": [
        "A) 3.5",
        "B) 5.0",
        "C) 2.5"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué representa h en el método de Euler?",
      "opciones": [
        "A) El tamaño de paso",
        "B) El orden de la ecuación",
        "C) La constante de integración"
      ],
      "respuestaCorrecta": 0
    }
  ]
};
