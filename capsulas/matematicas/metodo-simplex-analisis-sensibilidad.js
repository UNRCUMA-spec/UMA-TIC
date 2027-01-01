export default {
  vista: "redisenada",
  titulo: "Método Simplex y Análisis de Sensibilidad",
  area: "Matemáticas y ciencias básicas",
  subarea: "Teoría y Práctica de la Optimización",
  duracion: "12 min",
  nivel: "Avanzado",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/analisis-sensibilidad.jpg",
  temaColor: {
    primario: "fuchsia",
    secundario: "violet",
    acento: "cyan",
    destacado: "amber",
    gradienteFondo: "from-fuchsia-50 via-violet-50 to-cyan-50",
    bordePrincipal: "border-fuchsia-400"
  },
  tags: [
    "Teoría y Práctica de la Optimización",
    "Método Simplex",
    "Variables de Holgura",
    "Precio Sombra",
    "Programación Lineal",
    "TIC"
  ],
  competenciaTemaCentral: "Teoría y Práctica de la Optimización / Forma estándar Simplex, variables de holgura y precios sombra",
  objetivoAprendizaje: "Estandarizar restricciones mediante variables de holgura para plantear el algoritmo Simplex e interpretar el precio sombra en el análisis de sensibilidad en un lapso de 12 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/analisis-sensibilidad.jpg"
        alt="Gráfico de métricas y variaciones porcentuales para análisis de sensibilidad y optimización"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      El <strong class="text-fuchsia-800">Método Simplex</strong> resuelve modelos de programación lineal con múltiples variables desplazándose algebraicamente entre vértices adyacentes de la región factible hasta alcanzar el valor óptimo de <strong class="text-violet-800">Z</strong>.
    </p>
    <p>
      Una vez obtenida la tabla óptima, el <strong class="text-cyan-800">análisis de sensibilidad</strong> evalúa cómo cambia la utilidad o costo cuando varían los recursos disponibles mediante el <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">Precio Sombra</span>. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "SD7XL226MNI",
  videoTitulo: "Precios sombra en el análisis de sensibilidad del método simplex",
  urlVideo: "https://www.youtube.com/embed/SD7XL226MNI",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · Forma Estándar · Precio Sombra · Simplex</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Método Simplex y Análisis de Sensibilidad
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Estandariza restricciones, alcanza la tabla óptima e interpreta el precio sombra en programación lineal.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Forma Estándar, Variables de Holgura y Optimalidad
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>En la forma estándar Simplex, las restricciones de menor o igual se convierten en igualdades añadiendo variables de holgura (<code>s<sub>i</sub> ≥ 0</code>):</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          a₁x₁ + a₂x₂ ≤ b &nbsp;⟶&nbsp; a₁x₁ + a₂x₂ + s₁ = b &nbsp;(s₁ ≥ 0)
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Holgura (s<sub>i</sub>):</strong> Representa recurso disponible no utilizado y entra con coeficiente <code>0</code> en la función objetivo.</li>
          <li><strong class="text-violet-800">Criterio de optimalidad:</strong> En maximización, se alcanza el óptimo cuando todos los indicadores <code>C<sub>j</sub> - Z<sub>j</sub> ≤ 0</code>.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Análisis de Sensibilidad y Precio Sombra
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>El <strong class="text-fuchsia-800">Precio Sombra</strong> indica cuánto varía <code>Z</code> por cada unidad adicional del recurso <code>b<sub>i</sub></code> dentro del rango de factibilidad:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-amber-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          ΔZ = (Precio Sombra<sub>i</sub>) × (Δb<sub>i</sub>)
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-violet-800">Recurso saturado (s<sub>i</sub> = 0):</strong> Puede tener precio sombra positivo (cuello de botella).</li>
          <li><strong class="text-cyan-800">Recurso con holgura (s<sub>i</sub> &gt; 0):</strong> Su precio sombra es <code>0</code>, ya que sobra recurso sin consumir.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Reglas de Pivoteo y Precauciones
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Columna y fila pivote:</strong> Selecciona la variable entrante con mayor mejora y aplica la prueba del cociente mínimo (<code>b<sub>i</sub> / a<sub>ij</sub></code> para <code>a<sub>ij</sub> &gt; 0</code>).</li>
          <li><strong class="text-violet-800">Validez del precio sombra:</strong> Solo aplica dentro del intervalo donde la base óptima se mantiene vigente.</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="simplex-sensibilidad">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>¿Para qué se introducen las variables de holgura (<code>s<sub>i</sub></code>) al plantear la tabla inicial del Método Simplex?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="false" data-feedback="Incorrecto. La función objetivo se conserva y se ajusta a la forma canónica/estándar." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Para eliminar la función objetivo</button>
        <button type="button" data-opcion="1" data-correcta="true" data-feedback="¡Correcto! Las variables de holgura convierten desigualdades (≤) en ecuaciones de igualdad (=)." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Para convertir las restricciones de desigualdad (≤) en ecuaciones de igualdad (=)</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. El Método Simplex trabaja sobre modelos lineales." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Para volver no lineal el modelo matemático</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. Las variables de holgura se definen no negativas (s_i ≥ 0)." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Para garantizar que todas las variables sean negativas</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para aplicar el Método Simplex y analizar sensibilidad:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="m3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Interpretar el precio sombra y las holguras en la tabla óptima.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="m1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Estandarizar restricciones incorporando variables de holgura <code>s<sub>i</sub> ≥ 0</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="m2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Pivotear entre vértices hasta cumplir el criterio de optimalidad.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Si en la solución óptima sobra parte de un recurso (es decir, <code>s<sub>i</sub> &gt; 0</code>), su precio sombra es <code>0</code>.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Si sobra recurso sin utilizar (s_i > 0), obtener más de ese recurso no mejora Z." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. Cuando s_i > 0 hay holgura disponible y el precio sombra vale 0." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la interpretación o regla correspondiente a cada término:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Precio sombra:</span>
          <select data-concepto="Precio sombra" data-ans="a" aria-label="Relacionar Precio sombra" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Cambio en Z por unidad adicional de recurso</option>
            <option value="b">Recurso consumido al 100% (cuello de botella)</option>
            <option value="c">Desplazamiento entre vértices adyacentes</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Holgura s₁ = 0:</span>
          <select data-concepto="Holgura s₁ = 0" data-ans="b" aria-label="Relacionar Holgura s1 = 0" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Cambio en Z por unidad adicional de recurso</option>
            <option value="b">Recurso consumido al 100% (cuello de botella)</option>
            <option value="c">Desplazamiento entre vértices adyacentes</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Algoritmo Simplex:</span>
          <select data-concepto="Algoritmo Simplex" data-ans="c" aria-label="Relacionar Algoritmo Simplex" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Cambio en Z por unidad adicional de recurso</option>
            <option value="b">Recurso consumido al 100% (cuello de botella)</option>
            <option value="c">Desplazamiento entre vértices adyacentes</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Si una restricción tiene precio sombra de <code>15</code> y su disponibilidad aumenta en <code>2</code> unidades (<code>Δb = 2</code>), ¿en cuánto aumenta <code>Z</code> (<code>ΔZ</code>)?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="30" placeholder="Escribe el número..." aria-label="Incremento en Z" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! ΔZ = 15 × 2 = 30." data-err="Inténtalo de nuevo (multiplica 15 por 2)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "¿Para qué se introducen las variables de holgura (sᵢ) al plantear la tabla inicial del Método Simplex?",
  opciones: [
    "Para eliminar la función objetivo",
    "Para convertir las restricciones de desigualdad (≤) en ecuaciones de igualdad (=)",
    "Para volver no lineal el modelo matemático",
    "Para garantizar que todas las variables sean negativas"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] ¿Para qué se introducen las variables de holgura (sᵢ) al plantear la tabla inicial del Método Simplex?",
      "opciones": [
        "Para eliminar la función objetivo",
        "Para convertir las restricciones de desigualdad (≤) en ecuaciones de igualdad (=)",
        "Para volver no lineal el modelo matemático",
        "Para garantizar que todas las variables sean negativas"
      ],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos del Método Simplex y análisis de sensibilidad",
      "instrucciones": "Ordena la resolución y el análisis posterior.",
      "items": [
        { "id": "m3", "texto": "Interpretar el precio sombra y las holguras en la tabla óptima." },
        { "id": "m1", "texto": "Estandarizar restricciones incorporando variables de holgura s_i ≥ 0." },
        { "id": "m2", "texto": "Pivotear entre vértices hasta cumplir el criterio de optimalidad." }
      ],
      "respuestaCorrecta": ["m1", "m2", "m3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Si en la solución óptima sobra parte de un recurso (s_i > 0), su precio sombra es 0.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada concepto con su significado:",
      "pares": [
        { "concepto": "Precio sombra", "definicion": "Cambio en Z por unidad adicional de recurso" },
        { "concepto": "Holgura s₁ = 0", "definicion": "Recurso consumido al 100% (cuello de botella)" },
        { "concepto": "Algoritmo Simplex", "definicion": "Desplazamiento entre vértices adyacentes" }
      ],
      "respuestaCorrecta": {
        "Precio sombra": "Cambio en Z por unidad adicional de recurso",
        "Holgura s₁ = 0": "Recurso consumido al 100% (cuello de botella)",
        "Algoritmo Simplex": "Desplazamiento entre vértices adyacentes"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] Si el precio sombra es 15 y Δb = 2, ¿cuál es el cambio ΔZ en la función objetivo?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "30"
    }
  ],
  quiz: [
    {
      "pregunta": "¿Para qué se introducen las variables de holgura (sᵢ) al plantear la tabla inicial del Método Simplex?",
      "opciones": [
        "Para eliminar la función objetivo",
        "Para convertir las restricciones de desigualdad (≤) en ecuaciones de igualdad (=)",
        "Para volver no lineal el modelo matemático",
        "Para garantizar que todas las variables sean negativas"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "En el análisis de sensibilidad del Método Simplex, ¿qué representa el 'precio sombra' asociado a una restricción?",
      "opciones": [
        "El cambio en el valor óptimo de Z por cada unidad adicional disponible del recurso",
        "El costo de oportunidad de una variable artificial",
        "El número total de iteraciones del algoritmo",
        "La holgura máxima permitida en el modelo"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si en la solución óptima una variable de holgura s₁ vale 0, ¿qué significa respecto a ese recurso?",
      "opciones": [
        "El recurso se consumió al 100% (restricción activa o saturada)",
        "Sobró todo el recurso sin utilizar",
        "El problema no tiene solución factible",
        "El precio sombra es obligatoriamente negativo"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Cómo recorre el algoritmo Simplex la región factible hasta encontrar el óptimo?",
      "opciones": [
        "Evaluando puntos aleatorios en el interior del polígono",
        "Desplazándose algebraicamente entre vértices adyacentes mejorando Z en cada paso",
        "Dividiendo el espacio en cuadrículas infinitesimales",
        "Calculando derivadas parciales de segundo orden"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "Si en la solución óptima sobra parte de un recurso (es decir, su variable de holgura sᵢ > 0), ¿cuál es su precio sombra?",
      "opciones": [
        "Infinito",
        "Cero (0), porque aumentar un recurso que ya sobra no mejora Z",
        "Igual al coeficiente de la función objetivo",
        "Siempre igual a 1"
      ],
      "respuestaCorrecta": 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "¿Qué coeficiente lleva una variable de holgura s_i en la función objetivo?",
      "opciones": [
        "A) 0",
        "B) 100",
        "C) El valor del lado derecho b_i"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Dentro de qué rango es válido el precio sombra calculado en la tabla óptima?",
      "opciones": [
        "A) Dentro del intervalo de factibilidad donde se mantiene la base óptima",
        "B) Para cualquier cambio infinito en b_i",
        "C) Solo cuando b_i = 0"
      ],
      "respuestaCorrecta": 0
    }
  ]
};
