export default {
  id: 42,
  idOriginalReferencia: 18,
  vista: "redisenada",
  titulo: "Gradiente, Derivada Direccional y Descenso del Gradiente",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Vectorial",
  duracion: "12 min",
  nivel: "Avanzado",
  formato: "Video",
  tags: [
    "Cálculo Vectorial",
    "Gradiente",
    "Machine Learning",
    "Campos Escalares"
  ],
  competenciaTemaCentral: "Cálculo Vectorial / Operador nabla, vector gradiente ∇f y optimización multivariable",
  objetivoAprendizaje: "Calcular el vector gradiente mediante derivadas parciales e interpretar su dirección de máximo ascenso y descenso en algoritmos de aprendizaje automático en un lapso de 12 minutos.",
  explicacion: "El vector gradiente (∇f) es el operador fundamental del cálculo multivariable que agrupa las derivadas parciales de una función escalar para señalar la dirección exacta de su máximo crecimiento, sirviendo como el motor matemático detrás de la optimización en el aprendizaje automático. Para dominar este tema y aplicarlo con rapidez, aquí tienes la información esencial, su conexión con la inteligencia artificial y los mejores trucos de cálculo (despliega cada sección para ver el detalle):",
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "ddtNJCTpNAk",
  videoTitulo: "Cálculo Vectorial | Ejercicio de Gradiente Resuelto",
  urlVideo: "https://youtu.be/ddtNJCTpNAk?si=jvpANUUhk6PIOzVf",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 space-y-4">
  <div class="text-center space-y-2">
    <i class="fas fa-compass text-4xl text-vino-800"></i>
    <h4 class="font-bold text-slate-800 text-base">Guía Interactiva: Vector Gradiente (∇f) y Optimización</h4>
    <p class="text-xs text-slate-600">Haz clic en cada botón para desplegar los conceptos, propiedades en IA y trucos de cálculo</p>
  </div>

  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <!-- Acordeón 1: Conceptos Fundamentales y Notación -->
    <details class="group bg-white rounded-lg border border-amber-200 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-amber-100/50 transition-colors list-none">
        <span class="flex items-center gap-2">
          <span class="bg-vino-800 text-white text-xs font-bold px-2 py-0.5 rounded">1</span>
          Conceptos Fundamentales y Notación (∇f)
        </span>
        <i class="fas fa-chevron-down text-xs text-vino-800 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2 text-xs text-slate-700 border-t border-amber-100 bg-white space-y-2.5 leading-relaxed">
        <p>El operador nabla (<strong>∇</strong>) es un operador diferencial vectorial que, al aplicarse a una función escalar <strong>f(x₁, x₂, ..., xₙ)</strong>, produce un vector llamado gradiente:</p>
        <div class="bg-amber-50/70 p-2 rounded border border-amber-200 text-center font-mono text-xs sm:text-sm font-bold text-vino-900">
          ∇f = ( ∂f/∂x₁ , ∂f/∂x₂ , ... , ∂f/∂xₙ )
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong>Entrada vs. Salida:</strong> El gradiente toma una función que devuelve un solo número (un escalar, como el error de un modelo) y la transforma en un vector que apunta en el espacio de entrada.</li>
          <li><strong>Ortogonalidad:</strong> El vector gradiente en un punto siempre es perpendicular (ortogonal) a la curva o superficie de nivel de la función que pasa por ese mismo punto.</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 2: Propiedades Críticas en Optimización y Machine Learning -->
    <details class="group bg-white rounded-lg border border-amber-200 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-amber-100/50 transition-colors list-none">
        <span class="flex items-center gap-2">
          <span class="bg-vino-800 text-white text-xs font-bold px-2 py-0.5 rounded">2</span>
          Propiedades Críticas en Optimización y Machine Learning
        </span>
        <i class="fas fa-chevron-down text-xs text-vino-800 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2 text-xs text-slate-700 border-t border-amber-100 bg-white space-y-2.5 leading-relaxed">
        <p>En algoritmos de aprendizaje automático, el objetivo casi siempre es minimizar una función de costo o pérdida <strong>J(θ)</strong>, donde <strong>θ</strong> representa los pesos del modelo:</p>
        <ol class="list-decimal pl-4 space-y-1.5">
          <li><strong>Dirección de Máximo Ascenso (∇f):</strong> Apunta hacia donde la función aumenta más rápido. La magnitud o norma del vector (<strong>‖∇f‖</strong>) indica qué tan inclinada es esa subida (la tasa máxima de cambio).</li>
          <li><strong>Dirección de Máximo Descenso (-∇f):</strong> Al multiplicar el gradiente por <strong>-1</strong>, el vector apunta hacia donde la función disminuye más rápido.</li>
          <li><strong>Algoritmo de Descenso del Gradiente:</strong> Para entrenar una red neuronal, los parámetros se actualizan iterativamente dando pasos en contra del gradiente:
            <div class="bg-amber-50/70 p-2 rounded border border-amber-200 text-center font-mono text-xs sm:text-sm font-bold text-vino-900 my-1.5">
              θ<sub>nuevo</sub> = θ<sub>actual</sub> − α · ∇J(θ)
            </div>
            donde <strong>α</strong> (tasa de aprendizaje o <em>learning rate</em>) controla el tamaño del paso.
          </li>
          <li><strong>Puntos Críticos (∇f = 0⃗):</strong> Cuando todas las derivadas parciales son cero, el algoritmo ha llegado a un mínimo local, un máximo local o un punto de silla (donde la pendiente es plana pero no es un extremo).</li>
        </ol>
      </div>
    </details>

    <!-- Acordeón 3: Trucos y Consejos para Calcular Rápido y Sin Errores -->
    <details class="group bg-white rounded-lg border border-amber-200 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-amber-100/50 transition-colors list-none">
        <span class="flex items-center gap-2">
          <span class="bg-vino-800 text-white text-xs font-bold px-2 py-0.5 rounded">3</span>
          Trucos y Consejos para Calcular Rápido y Sin Errores
        </span>
        <i class="fas fa-chevron-down text-xs text-vino-800 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2 text-xs text-slate-700 border-t border-amber-100 bg-white space-y-2 leading-relaxed">
        <p>Para resolver ejercicios de gradientes en menos de 12 minutos o depurar algoritmos, aplica estas reglas prácticas:</p>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong>Regla de "Congelamiento Mental":</strong> Al calcular <strong>∂f/∂x</strong>, tapa o subraya mentalmente las demás variables (<em>y, z, w</em>) y trátalas como números constantes (como 5 o π). Si un término no contiene <em>x</em>, su derivada parcial respecto a <em>x</em> es automáticamente cero.</li>
          <li><strong>Separa constantes antes de derivar:</strong> En expresiones como <strong>(5x²y³) / z</strong> al derivar respecto a <em>x</em>, extrae lo que no sea <em>x</em>: <strong>(5y³/z) · d/dx(x²)</strong>, evitando reglas innecesarias de producto o cociente.</li>
          <li><strong>No confundas el vector gradiente con el gradiente evaluado:</strong> <strong>∇f(x, y)</strong> es una fórmula vectorial con variables (ej. <em>⟨2x, 3y²⟩</em>), mientras que <strong>∇f(1, 2)</strong> es un vector numérico en ese punto (ej. <em>⟨2, 12⟩</em>). Evalúa los números después de derivar, nunca antes.</li>
          <li><strong>Cuidado con la tasa de aprendizaje (α) en IA:</strong> Si <strong>α</strong> es muy grande, el algoritmo saltará de un lado a otro del valle sin converger; si es muy pequeño, el entrenamiento tardará demasiado o quedará atrapado en un mínimo local poco óptimo.</li>
          <li><strong>Atención a los "Puntos de Silla" en redes profundas:</strong> En espacios de muchas dimensiones, cuando <strong>∇f ≈ 0</strong>, es más probable encontrar un punto de silla que un mínimo real. Por eso se emplean variantes con momento (como <em>Adam</em>) que ayudan a avanzar fuera de zonas planas.</li>
        </ul>
      </div>
    </details>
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
  quiz: [
    {
      pregunta: "¿Hacia dónde apunta el vector gradiente ∇f(x, y) evaluado en un punto del dominio de una función diferenciable?",
      opciones: [
        "Hacia la dirección donde la función permanece constante",
        "Hacia la dirección de máxima tasa de incremento de la función",
        "Siempre hacia el origen de coordenadas",
        "En dirección tangente a la curva de nivel"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál es la relación geométrica entre el vector gradiente ∇f(x, y) y las curvas de nivel de la función f?",
      opciones: [
        "Son paralelos entre sí",
        "El gradiente es ortogonal (perpendicular) a las curvas de nivel",
        "Forman siempre un ángulo de 45°",
        "No guardan relación geométrica"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿En qué dirección avanza el algoritmo de Descenso del Gradiente para minimizar una función de error L?",
      opciones: [
        "En dirección +∇L",
        "En dirección -∇L",
        "En dirección perpendicular a ∇L",
        "En dirección paralela al eje X"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué representa la magnitud ||∇f(x, y)|| del vector gradiente en un punto dado?",
      opciones: [
        "El valor mínimo de la función",
        "La tasa máxima de cambio de la función en ese punto",
        "El área bajo la superficie",
        "La distancia al origen de coordenadas"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cómo se calcula la derivada direccional Dᵤf(x, y) en la dirección de un vector unitario u?",
      opciones: [
        "Sumando las componentes de ∇f y u",
        "Mediante el producto punto ∇f(x, y) · u",
        "Calculando el producto cruz ∇f × u",
        "Dividiendo ∇f entre la norma de u al cuadrado"
      ],
      respuestaCorrecta: 1
    }
  ]
};