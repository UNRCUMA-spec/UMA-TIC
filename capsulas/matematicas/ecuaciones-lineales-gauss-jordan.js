export default {
  id: 34,
  idOriginalReferencia: 10,
  vista: "redisenada",
  titulo: "Micro-Álgebra: Resolución de Ecuaciones Lineales y Gauss-Jordan",
  area: "Matemáticas y ciencias básicas",
  subarea: "Álgebra",
  duracion: "10 min",
  nivel: "Básico",
  formato: "Video",
  tags: [
    "Álgebra",
    "Ecuaciones Lineales",
    "Matrices",
    "Gauss-Jordan"
  ],
  competenciaTemaCentral: "Álgebra / Ecuaciones lineales (ax + b = c) y sistemas matriciales Ax = b",
  objetivoAprendizaje: "Identificar la estructura de ecuaciones y sistemas lineales, aplicar el principio de la balanza y operaciones elementales por renglón para despejar incógnitas y verificar resultados en un lapso de 10 minutos.",
  explicacion: "El método de Gauss-Jordan es un algoritmo de álgebra lineal que resuelve sistemas de ecuaciones lineales transformando su matriz aumentada en una matriz identidad, lo que permite leer el valor directo de cada incógnita sin necesidad de sustitución hacia atrás. Este enfoque de 'Micro-Álgebra' se centra en dominar las operaciones elementales de fila con precisión y velocidad para evitar errores aritméticos (despliega cada sección para ver el detalle):",
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "PQNVkfcXgyc",
  videoTitulo: "Domina GAUSS-JORDAN: Resuelve Sistemas de Ecuaciones FÁCILMENTE ✅",
  urlVideo: "https://youtu.be/PQNVkfcXgyc?si=stXhbuQ9OBPehfIT",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 space-y-4">
  <div class="text-center space-y-2">
    <i class="fas fa-table-cells text-4xl text-vino-800"></i>
    <h4 class="font-bold text-slate-800 text-base">Guía Interactiva: Gauss-Jordan y Micro-Álgebra</h4>
    <p class="text-xs text-slate-600">Haz clic en cada botón para desplegar los conceptos, operaciones, algoritmo y consejos</p>
  </div>

  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <!-- Acordeón 1: Conceptos Fundamentales -->
    <details class="group bg-white rounded-lg border border-amber-200 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-amber-100/50 transition-colors list-none">
        <span class="flex items-center gap-2">
          <span class="bg-vino-800 text-white text-xs font-bold px-2 py-0.5 rounded">1</span>
          Conceptos Fundamentales y Matriz FERF
        </span>
        <i class="fas fa-chevron-down text-xs text-vino-800 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2 text-xs text-slate-700 border-t border-amber-100 bg-white space-y-2.5 leading-relaxed">
        <p>Para aplicar Gauss-Jordan, primero debes traducir el sistema de ecuaciones a una matriz aumentada <strong>[A | B]</strong>, donde <strong>A</strong> contiene los coeficientes de las variables y <strong>B</strong> los términos independientes.</p>
        <p>El objetivo final es llegar a la <strong>Forma Escalonada Reducida por Filas (FERF)</strong>:</p>
        <div class="bg-amber-50/70 p-2.5 rounded border border-amber-200 text-center font-mono text-xs sm:text-sm font-bold text-vino-900">
          [ 1 &nbsp; 0 &nbsp; 0 &nbsp;|&nbsp; x ]<br>
          [ 0 &nbsp; 1 &nbsp; 0 &nbsp;|&nbsp; y ]<br>
          [ 0 &nbsp; 0 &nbsp; 1 &nbsp;|&nbsp; z ]
        </div>
      </div>
    </details>

    <!-- Acordeón 2: Las 3 Operaciones Elementales de Fila -->
    <details class="group bg-white rounded-lg border border-amber-200 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-amber-100/50 transition-colors list-none">
        <span class="flex items-center gap-2">
          <span class="bg-vino-800 text-white text-xs font-bold px-2 py-0.5 rounded">2</span>
          Las 3 Operaciones Elementales de Fila
        </span>
        <i class="fas fa-chevron-down text-xs text-vino-800 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2 text-xs text-slate-700 border-t border-amber-100 bg-white space-y-3 leading-relaxed">
        <p>Solo tienes permitido hacer tres movimientos legales para no alterar la solución del sistema:</p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
          <div class="bg-amber-50/60 p-2.5 rounded-lg border border-amber-200">
            <strong class="text-vino-900 block">1. Intercambio</strong>
            <span class="font-mono text-xs font-bold text-slate-800">F<sub>i</sub> ↔ F<sub>j</sub></span><br>
            <span class="text-[11px] text-slate-600">Intercambiar dos filas entre sí</span>
          </div>
          <div class="bg-amber-50/60 p-2.5 rounded-lg border border-amber-200">
            <strong class="text-vino-900 block">2. Escalamiento</strong>
            <span class="font-mono text-xs font-bold text-slate-800">k · F<sub>i</sub> → F<sub>i</sub> (k ≠ 0)</span><br>
            <span class="text-[11px] text-slate-600">Multiplicar una fila por un número distinto de cero</span>
          </div>
          <div class="bg-amber-50/60 p-2.5 rounded-lg border border-amber-200">
            <strong class="text-vino-900 block">3. Reemplazo</strong>
            <span class="font-mono text-xs font-bold text-slate-800">F<sub>i</sub> + k · F<sub>j</sub> → F<sub>i</sub></span><br>
            <span class="text-[11px] text-slate-600">Sumar o restar un múltiplo de otra fila</span>
          </div>
        </div>
      </div>
    </details>

    <!-- Acordeón 3: El Algoritmo Paso a Paso -->
    <details class="group bg-white rounded-lg border border-amber-200 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-amber-100/50 transition-colors list-none">
        <span class="flex items-center gap-2">
          <span class="bg-vino-800 text-white text-xs font-bold px-2 py-0.5 rounded">3</span>
          El Algoritmo Paso a Paso (Columna por Columna)
        </span>
        <i class="fas fa-chevron-down text-xs text-vino-800 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2 text-xs text-slate-700 border-t border-amber-100 bg-white space-y-2 leading-relaxed">
        <p>Trabaja siempre columna por columna, de izquierda a derecha:</p>
        <ol class="list-decimal pl-4 space-y-1.5">
          <li><strong>Ubica el pivote:</strong> En la columna actual, busca convertir el elemento de la diagonal principal en un <strong>1</strong> (pivote). Si es <strong>0</strong>, intercambia esa fila con una inferior que tenga un número distinto de cero.</li>
          <li><strong>Haz ceros en el resto de la columna:</strong> Usa el pivote (el <strong>1</strong>) para eliminar los números que están tanto arriba como abajo de él mediante sumas o restas de filas.</li>
          <li><strong>Avanza a la siguiente columna:</strong> Repite el proceso en la siguiente columna hacia la derecha hasta completar la matriz identidad en el lado izquierdo.</li>
        </ol>
      </div>
    </details>

    <!-- Acordeón 4: Trucos y Consejos de Micro-Álgebra -->
    <details class="group bg-white rounded-lg border border-amber-200 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-amber-100/50 transition-colors list-none">
        <span class="flex items-center gap-2">
          <span class="bg-vino-800 text-white text-xs font-bold px-2 py-0.5 rounded">4</span>
          Trucos y Consejos para No Fallar (Micro-Álgebra)
        </span>
        <i class="fas fa-chevron-down text-xs text-vino-800 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2 text-xs text-slate-700 border-t border-amber-100 bg-white space-y-2.5 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong>Evita las fracciones hasta el final:</strong> Si dividir para hacer un <strong>1</strong> genera fracciones incómodas (como <em>7/3</em>), no dividas todavía. Primero busca si otra fila tiene un <strong>1</strong> o un <strong>-1</strong> en esa misma columna e intercámbialas; si no, haz ceros multiplicando cruzado (por ejemplo: <em>3F<sub>2</sub> - 2F<sub>1</sub></em>) y deja la división para el último paso.</li>
          <li><strong>Simplifica filas antes de operar:</strong> Si toda una fila es divisible entre un mismo número (ej. <em>4x - 8y + 12z = 16</em>), divídela entre <strong>4</strong> de inmediato para trabajar con números pequeños y reducir errores mentales.</li>
          <li><strong>Sigue el orden "Columna por Columna":</strong> Nunca intentes hacer ceros en la tercera columna antes de terminar por completo con la primera y la segunda, ya que hacerlo en desorden puede arruinar los ceros conseguidos.</li>
          <li><strong>Etiqueta cada paso:</strong> Escribe siempre al lado de la fila la operación realizada (ej. <em>F<sub>2</sub> ← F<sub>2</sub> - 3F<sub>1</sub></em>) para rastrear errores de signo en segundos sin empezar desde cero.</li>
        </ul>
        <div class="bg-amber-50/70 p-2.5 rounded-lg border border-amber-200 space-y-1.5">
          <strong class="text-vino-900 block">Identifica rápido los casos especiales:</strong>
          <p><strong>Sin solución (Sistema inconsistente):</strong> Si una fila se convierte en <strong>[ 0 &nbsp; 0 &nbsp; 0 | k ]</strong> (con <em>k ≠ 0</em>), detente: no hay solución porque <em>0 = k</em> es falso.</p>
          <p><strong>Soluciones infinitas (Sistema dependiente):</strong> Si una fila completa se vuelve <strong>[ 0 &nbsp; 0 &nbsp; 0 | 0 ]</strong>, hay menos ecuaciones útiles que incógnitas; expresa las soluciones en función de un parámetro (como <em>t</em>).</p>
        </div>
      </div>
    </details>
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
      pregunta: "¿Cuál es el valor de x en la ecuación lineal 3x - 5 = 10?",
      opciones: [
        "x = 3",
        "x = 5",
        "x = 15",
        "x = -5"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "En el método de Gauss-Jordan, ¿qué forma adopta la matriz de coeficientes al finalizar cuando el sistema tiene solución única?",
      opciones: [
        "Matriz nula",
        "Matriz identidad (I)",
        "Matriz triangular superior",
        "Matriz fila"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "Al resolver 4x + 8 = 20, ¿cuál es el primer paso lógico para aislar el término con x?",
      opciones: [
        "Dividir todo entre 4",
        "Restar 8 en ambos lados",
        "Multiplicar por 20",
        "Sumar 8 en ambos lados"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál es el valor de x en la ecuación lineal 4x + 8 = 20?",
      opciones: [
        "x = 2",
        "x = 3",
        "x = 5",
        "x = 7"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué operación elemental de fila permite intercambiar dos renglones sin alterar la solución del sistema?",
      opciones: [
        "Escalamiento (k · Fi → Fi)",
        "Intercambio (Fi ↔ Fj)",
        "Reemplazo (Fi + k · Fj → Fi)",
        "Multiplicación por cero"
      ],
      respuestaCorrecta: 1
    }
  ],
  quiz: [
    {
      pregunta: "¿Cuál es el valor de x en la ecuación lineal 3x - 5 = 10?",
      opciones: [
        "x = 3",
        "x = 5",
        "x = 15",
        "x = -5"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "En el método de Gauss-Jordan, ¿qué forma adopta la matriz de coeficientes al finalizar cuando el sistema tiene solución única?",
      opciones: [
        "Matriz nula",
        "Matriz identidad (I)",
        "Matriz triangular superior",
        "Matriz fila"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "Al resolver 4x + 8 = 20, ¿cuál es el primer paso lógico para aislar el término con x?",
      opciones: [
        "Dividir todo entre 4",
        "Restar 8 en ambos lados",
        "Multiplicar por 20",
        "Sumar 8 en ambos lados"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál es el valor de x en la ecuación lineal 4x + 8 = 20?",
      opciones: [
        "x = 2",
        "x = 3",
        "x = 5",
        "x = 7"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué operación elemental de fila permite intercambiar dos renglones sin alterar la solución del sistema?",
      opciones: [
        "Escalamiento (k · Fi → Fi)",
        "Intercambio (Fi ↔ Fj)",
        "Reemplazo (Fi + k · Fj → Fi)",
        "Multiplicación por cero"
      ],
      respuestaCorrecta: 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      pregunta: "¿Cuál es el valor de x en la ecuación lineal 3x - 5 = 10?",
      opciones: [
        "x = 3",
        "x = 5",
        "x = 15",
        "x = -5"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "En el método de Gauss-Jordan, ¿qué forma adopta la matriz de coeficientes al finalizar cuando el sistema tiene solución única?",
      opciones: [
        "Matriz nula",
        "Matriz identidad (I)",
        "Matriz triangular superior",
        "Matriz fila"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "Al resolver 4x + 8 = 20, ¿cuál es el primer paso lógico para aislar el término con x?",
      opciones: [
        "Dividir todo entre 4",
        "Restar 8 en ambos lados",
        "Multiplicar por 20",
        "Sumar 8 en ambos lados"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál es el valor de x en la ecuación lineal 4x + 8 = 20?",
      opciones: [
        "x = 2",
        "x = 3",
        "x = 5",
        "x = 7"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué operación elemental de fila permite intercambiar dos renglones sin alterar la solución del sistema?",
      opciones: [
        "Escalamiento (k · Fi → Fi)",
        "Intercambio (Fi ↔ Fj)",
        "Reemplazo (Fi + k · Fj → Fi)",
        "Multiplicación por cero"
      ],
      respuestaCorrecta: 1
    }
  ]
};