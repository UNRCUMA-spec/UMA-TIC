export default {
  vista: "redisenada",
  titulo: "Gradiente, Derivada Direccional y Descenso del Gradiente",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Vectorial",
  duracion: "12 min",
  nivel: "Avanzado",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/gradiente-deriv-direcc.jpg",
  temaColor: {
    "primario": "fuchsia",
    "secundario": "violet",
    "acento": "cyan",
    "destacado": "amber",
    "gradienteFondo": "from-fuchsia-50 via-violet-50 to-cyan-50",
    "bordePrincipal": "border-fuchsia-400"
  },
  tags: [
    "Cálculo Vectorial",
    "Gradiente",
    "Machine Learning",
    "Campos Escalares",
    "TIC"
  ],
  competenciaTemaCentral: "Cálculo Vectorial / Operador nabla, vector gradiente ∇f y optimización multivariable",
  objetivoAprendizaje: "Calcular el vector gradiente mediante derivadas parciales e interpretar su dirección de máximo ascenso y descenso en algoritmos de aprendizaje automático en un lapso de 12 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/gradiente-deriv-direcc.jpg"
        alt="Superficie de pérdida 3D y descenso del gradiente hacia el mínimo"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      El <strong class="text-fuchsia-800">vector gradiente (∇f)</strong> es el operador fundamental del cálculo multivariable que agrupa las derivadas parciales de una función escalar para señalar la dirección exacta de su máximo crecimiento, sirviendo como el motor matemático detrás de la optimización en el <strong class="text-violet-800">aprendizaje automático</strong>.
    </p>
    <p>
      Su opuesto <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">−∇f</span> guía el <span class="bg-cyan-100 text-cyan-900 font-semibold px-1.5 py-0.5 rounded border border-cyan-300">descenso del gradiente</span> hacia el mínimo de la función de costo. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "ddtNJCTpNAk",
  videoTitulo: "Cálculo Vectorial | Ejercicio de Gradiente Resuelto",
  urlVideo: "https://www.youtube.com/embed/ddtNJCTpNAk",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · ∇f · Derivada Direccional · Descenso del Gradiente</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Gradiente, Derivada Direccional y Descenso del Gradiente
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Haz clic en cada sección para desplegar los conceptos, propiedades en IA y trucos de cálculo.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Conceptos Fundamentales y Notación (∇f)
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>El operador nabla (<strong>∇</strong>) es un operador diferencial vectorial que, al aplicarse a una función escalar <strong>f(x₁, x₂, ..., xₙ)</strong>, produce un vector llamado gradiente:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          ∇f = ( ∂f/∂x₁ , ∂f/∂x₂ , ... , ∂f/∂xₙ )
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Entrada vs. Salida:</strong> El gradiente toma una función que devuelve un solo número (un escalar, como el error de un modelo) y la transforma en un vector que apunta en el espacio de entrada.</li>
          <li><strong class="text-violet-800">Ortogonalidad:</strong> El vector gradiente en un punto siempre es perpendicular (ortogonal) a la curva o superficie de nivel de la función que pasa por ese mismo punto.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Propiedades Críticas en Optimización y Machine Learning
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>En algoritmos de aprendizaje automático, el objetivo casi siempre es minimizar una función de costo o pérdida <strong>J(θ)</strong>, donde <strong>θ</strong> representa los pesos del modelo:</p>
        <ol class="list-decimal pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Dirección de Máximo Ascenso (∇f):</strong> Apunta hacia donde la función aumenta más rápido. La magnitud o norma del vector (<strong>‖∇f‖</strong>) indica qué tan inclinada es esa subida (la tasa máxima de cambio).</li>
          <li><strong class="text-violet-800">Dirección de Máximo Descenso (-∇f):</strong> Al multiplicar el gradiente por <strong>-1</strong>, el vector apunta hacia donde la función disminuye más rápido.</li>
          <li><strong class="text-cyan-800">Algoritmo de Descenso del Gradiente:</strong> Para entrenar una red neuronal, los parámetros se actualizan iterativamente dando pasos en contra del gradiente:
            <div class="bg-gradient-to-r from-fuchsia-50 to-cyan-50 p-2 rounded-lg border-2 border-violet-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1.5">
              θ<sub>nuevo</sub> = θ<sub>actual</sub> − α · ∇J(θ)
            </div>
            donde <strong>α</strong> (tasa de aprendizaje o <em>learning rate</em>) controla el tamaño del paso.
          </li>
          <li><strong class="text-amber-800">Puntos Críticos (∇f = 0⃗):</strong> Cuando todas las derivadas parciales son cero, el algoritmo ha llegado a un mínimo local, un máximo local o un punto de silla (donde la pendiente es plana pero no es un extremo).</li>
        </ol>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Trucos y Consejos para Calcular Rápido y Sin Errores
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <p>Para resolver ejercicios de gradientes en menos de 12 minutos o depurar algoritmos, aplica estas reglas prácticas:</p>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Regla de "Congelamiento Mental":</strong> Al calcular <strong>∂f/∂x</strong>, tapa o subraya mentalmente las demás variables (<em>y, z, w</em>) y trátalas como números constantes (como 5 o π). Si un término no contiene <em>x</em>, su derivada parcial respecto a <em>x</em> es automáticamente cero.</li>
          <li><strong class="text-violet-800">Separa constantes antes de derivar:</strong> En expresiones como <strong>(5x²y³) / z</strong> al derivar respecto a <em>x</em>, extrae lo que no sea <em>x</em>: <strong>(5y³/z) · d/dx(x²)</strong>, evitando reglas innecesarias de producto o cociente.</li>
          <li><strong class="text-cyan-800">No confundas el vector gradiente con el gradiente evaluado:</strong> <strong>∇f(x, y)</strong> es una fórmula vectorial con variables (ej. <em>⟨2x, 3y²⟩</em>), mientras que <strong>∇f(1, 2)</strong> es un vector numérico en ese punto (ej. <em>⟨2, 12⟩</em>). Evalúa los números después de derivar, nunca antes.</li>
          <li><strong class="text-amber-800">Cuidado con la tasa de aprendizaje (α) en IA:</strong> Si <strong>α</strong> es muy grande, el algoritmo saltará de un lado a otro del valle sin converger; si es muy pequeño, el entrenamiento tardará demasiado o quedará atrapado en un mínimo local poco óptimo.</li>
          <li><strong class="text-fuchsia-800">Atención a los "Puntos de Silla" en redes profundas:</strong> En espacios de muchas dimensiones, cuando <strong>∇f ≈ 0</strong>, es más probable encontrar un punto de silla que un mínimo real. Por eso se emplean variantes con momento (como <em>Adam</em>) que ayudan a avanzar fuera de zonas planas.</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="gradiente-derivada-direccional">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>¿Hacia dónde apunta el vector gradiente <code>∇f(x, y)</code> evaluado en un punto del dominio de una función diferenciable?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="false" data-feedback="Incorrecto. Donde la función permanece constante es la dirección tangente a la curva de nivel." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Hacia la dirección donde la función permanece constante</button>
        <button type="button" data-opcion="1" data-correcta="true" data-feedback="¡Correcto! El gradiente siempre señala la dirección de máximo incremento de f." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Hacia la dirección de máxima tasa de incremento de la función</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. La dirección depende de las derivadas parciales en ese punto, no del origen." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Siempre hacia el origen de coordenadas</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. El gradiente es perpendicular (ortogonal), no tangente." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">En dirección tangente a la curva de nivel</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para aplicar un paso de Descenso del Gradiente:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="g3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Actualizar los parámetros restando <code>α · ∇J(θ)</code> al valor actual.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="g1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Calcular las derivadas parciales de la función de costo <code>J(θ)</code> respecto a cada parámetro.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="g2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Evaluar el vector gradiente <code>∇J(θ)</code> en el punto actual.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>El vector gradiente <code>∇f(x, y)</code> es siempre perpendicular (ortogonal) a las curvas de nivel de la función.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! La derivada direccional tangente a la curva de nivel es 0, por lo que ∇f es ortogonal." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. El gradiente siempre es ortogonal a las curvas de nivel." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la interpretación correcta para cada expresión del cálculo vectorial:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Dirección -∇f:</span>
          <select data-concepto="Dirección -∇f" data-ans="a" aria-label="Relacionar Dirección -∇f" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Dirección de máximo descenso de la función</option>
            <option value="b">Tasa máxima de cambio en un punto</option>
            <option value="c">Derivada direccional en dirección del vector unitario u</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Norma ‖∇f‖:</span>
          <select data-concepto="Norma ‖∇f‖" data-ans="b" aria-label="Relacionar Norma ‖∇f‖" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Dirección de máximo descenso de la función</option>
            <option value="b">Tasa máxima de cambio en un punto</option>
            <option value="c">Derivada direccional en dirección del vector unitario u</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Producto ∇f · u:</span>
          <select data-concepto="Producto ∇f · u" data-ans="c" aria-label="Relacionar Producto ∇f · u" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Dirección de máximo descenso de la función</option>
            <option value="b">Tasa máxima de cambio en un punto</option>
            <option value="c">Derivada direccional en dirección del vector unitario u</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>En un punto crítico (mínimo local, máximo local o punto de silla), ¿a qué número son iguales todas las derivadas parciales del gradiente?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="0" placeholder="Escribe el número..." aria-label="Valor de las derivadas parciales en un punto crítico" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! En un punto crítico, ∇f = 0⃗." data-err="Inténtalo de nuevo (recuerda la condición ∇f = 0)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "¿Hacia dónde apunta el vector gradiente ∇f(x, y) evaluado en un punto del dominio de una función diferenciable?",
  opciones: [
    "Hacia la dirección donde la función permanece constante",
    "Hacia la dirección de máxima tasa de incremento de la función",
    "Siempre hacia el origen de coordenadas",
    "En dirección tangente a la curva de nivel"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] ¿Hacia dónde apunta el vector gradiente ∇f(x, y) evaluado en un punto del dominio de una función diferenciable?",
      "opciones": [
        "Hacia la dirección donde la función permanece constante",
        "Hacia la dirección de máxima tasa de incremento de la función",
        "Siempre hacia el origen de coordenadas",
        "En dirección tangente a la curva de nivel"
      ],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para aplicar un paso de Descenso del Gradiente",
      "instrucciones": "Ordena la secuencia para actualizar los parámetros θ de un modelo.",
      "items": [
        { "id": "g3", "texto": "Actualizar los parámetros restando α · ∇J(θ) al valor actual." },
        { "id": "g1", "texto": "Calcular las derivadas parciales de la función de costo J(θ) respecto a cada parámetro." },
        { "id": "g2", "texto": "Evaluar el vector gradiente ∇J(θ) en el punto actual." }
      ],
      "respuestaCorrecta": ["g1", "g2", "g3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] El vector gradiente ∇f(x, y) es siempre perpendicular (ortogonal) a las curvas de nivel de la función.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada expresión con su interpretación geométrica o matemática:",
      "pares": [
        { "concepto": "Dirección -∇f", "definicion": "Dirección de máximo descenso de la función" },
        { "concepto": "Norma ‖∇f‖", "definicion": "Tasa máxima de cambio en un punto" },
        { "concepto": "Producto ∇f · u", "definicion": "Derivada direccional en dirección del vector unitario u" }
      ],
      "respuestaCorrecta": {
        "Dirección -∇f": "Dirección de máximo descenso de la función",
        "Norma ‖∇f‖": "Tasa máxima de cambio en un punto",
        "Producto ∇f · u": "Derivada direccional en dirección del vector unitario u"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] En un punto crítico (mínimo, máximo o punto de silla), ¿a qué número son iguales todas las derivadas parciales del gradiente?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "0"
    }
  ],
  quiz: [
    {
      "pregunta": "¿Hacia dónde apunta el vector gradiente ∇f(x, y) evaluado en un punto del dominio de una función diferenciable?",
      "opciones": [
        "Hacia la dirección donde la función permanece constante",
        "Hacia la dirección de máxima tasa de incremento de la función",
        "Siempre hacia el origen de coordenadas",
        "En dirección tangente a la curva de nivel"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cuál es la relación geométrica entre el vector gradiente ∇f(x, y) y las curvas de nivel de la función f?",
      "opciones": [
        "Son paralelos entre sí",
        "El gradiente es ortogonal (perpendicular) a las curvas de nivel",
        "Forman siempre un ángulo de 45°",
        "No guardan relación geométrica"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿En qué dirección avanza el algoritmo de Descenso del Gradiente para minimizar una función de error L?",
      "opciones": [
        "En dirección +∇L",
        "En dirección -∇L",
        "En dirección perpendicular a ∇L",
        "En dirección paralela al eje X"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Qué representa la magnitud ||∇f(x, y)|| del vector gradiente en un punto dado?",
      "opciones": [
        "El valor mínimo de la función",
        "La tasa máxima de cambio de la función en ese punto",
        "El área bajo la superficie",
        "La distancia al origen de coordenadas"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cómo se calcula la derivada direccional Dᵤf(x, y) en la dirección de un vector unitario u?",
      "opciones": [
        "Sumando las componentes de ∇f y u",
        "Mediante el producto punto ∇f(x, y) · u",
        "Calculando el producto cruz ∇f × u",
        "Dividiendo ∇f entre la norma de u al cuadrado"
      ],
      "respuestaCorrecta": 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "En la actualización θ_nuevo = θ_actual − α · ∇J(θ), ¿qué controla el parámetro α?",
      "opciones": [
        "A) El tamaño del paso (tasa de aprendizaje)",
        "B) El número de variables de la función",
        "C) La dirección ortogonal al gradiente"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Cuando ∇f = 0⃗ en un punto, el punto es:",
      "opciones": [
        "A) Un punto crítico (mínimo, máximo o punto de silla)",
        "B) Una discontinuidad inevitable",
        "C) Un vector de norma infinita"
      ],
      "respuestaCorrecta": 0
    }
  ]
};
