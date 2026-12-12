export default {
  id: 48,
  idOriginalReferencia: 24,
  vista: "redisenada",
  titulo: "Inducción Electromagnética: Ley de Faraday y Ley de Lenz",
  area: "Matemáticas y ciencias básicas",
  subarea: "Electricidad y Magnetismo",
  duracion: "12 min",
  nivel: "Avanzado",
  formato: "Video",
  tags: [
    "Electricidad y Magnetismo",
    "Inducción",
    "Faraday",
    "Lenz",
    "Telecomunicaciones"
  ],
  competenciaTemaCentral: "Electricidad y Magnetismo / Flujo magnético, inducción de fem (Faraday) y sentido de oposición (Lenz)",
  objetivoAprendizaje: "Analizar la generación de fuerza electromotriz inducida por variación del flujo magnético y determinar el sentido de la corriente inducida mediante la Ley de Lenz en un lapso de 12 minutos.",
  explicacion: "La inducción electromagnética explica cómo campos magnéticos variables generan corriente eléctrica en conductores (principio de transformadores, fuentes conmutadas y etiquetas RFID/NFC). Para que exista corriente inducida en una espira o bobina de N vueltas debe ocurrir un cambio en el tiempo: un campo magnético estático, por muy fuerte que sea, no induce corriente. Explora los conceptos, las 3 formas de inducir corriente y los trucos de resolución desplegando cada sección:",
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "zVzWm1f9JD4",
  videoTitulo: "INDUCCIÓN ELECTROMAGNÉTICA Resumen y Ejemplos: Ley de Faraday-Lenz, FEM en espira y Flujo Magnético",
  urlVideo: "https://youtu.be/zVzWm1f9JD4?si=fMswtrC-L9bHJ1Hs",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-700">Cápsula Interactiva · N(μ, σ²) / Faraday-Lenz</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Inducción Electromagnética: Ley de Faraday y Ley de Lenz
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Una experiencia de microaprendizaje para comprender conceptos, explorar recursos y poner lo aprendido en práctica.
    </p>
  </div>

  <div class="text-center space-y-2">
    <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white border-2 border-violet-500 shadow-sm mx-auto">
      <i class="fas fa-magnet text-3xl text-slate-800"></i>
    </div>
    <h4 class="font-bold text-slate-900 text-base">Guía Interactiva: Inducción Electromagnética</h4>
    <p class="text-xs text-slate-600">Haz clic en cada botón para desplegar las fórmulas, mecanismos de inducción y trucos prácticos</p>
  </div>

  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <!-- Acordeón 1: Conceptos Fundamentales y Fórmulas -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/70 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-violet-300">1</span>
          Conceptos Fundamentales y Fórmulas
        </span>
        <i class="fas fa-chevron-down text-xs text-slate-600 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>Para que exista corriente inducida en una espira o bobina de <strong>N</strong> vueltas, debe ocurrir un cambio en el tiempo. Un campo magnético estático, por muy fuerte que sea, no induce corriente.</p>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong>Flujo Magnético (Φ<sub>B</sub>):</strong> Mide la cantidad de líneas de campo magnético (<strong>B</strong>) que atraviesan perpendicularmente un área (<strong>A</strong>):
            <div class="bg-cyan-50/80 p-2 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
              Φ<sub>B</sub> = B · A · cos(θ)
            </div>
            donde <strong>θ</strong> es el ángulo entre el campo magnético y el vector normal (perpendicular) a la superficie.
          </li>
          <li><strong>Ley de Inducción de Faraday:</strong> Establece que la fem inducida (<strong>ε</strong>) depende de qué tan rápido cambie el flujo magnético:
            <div class="bg-cyan-50/80 p-2 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
              ε = -N · (dΦ<sub>B</sub> / dt)
            </div>
          </li>
          <li><strong>Ley de Lenz (El signo negativo):</strong> La corriente inducida siempre fluye en un sentido tal que genera su propio campo magnético (<strong>B<sub>ind</sub></strong>) para contrarrestar el cambio en el flujo externo (<strong>ΔΦ<sub>B</sub></strong>).</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 2: Las 3 Formas de Inducir Corriente -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/70 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Las 3 Formas de Inducir Corriente
        </span>
        <i class="fas fa-chevron-down text-xs text-slate-600 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>Según la ecuación <strong>Φ<sub>B</sub> = B · A · cos(θ)</strong>, puedes generar electricidad variando cualquiera de estos tres factores en el tiempo:</p>
        <ol class="list-decimal pl-4 space-y-1.5">
          <li><strong>Variando el campo magnético (B):</strong> Acercando o alejando un imán, o usando corriente alterna en una bobina primaria (principio de transformadores y fuentes conmutadas).</li>
          <li><strong>Variando el área (A):</strong> Estirando, encogiendo o deslizando una varilla conductora sobre rieles dentro de un campo magnético.</li>
          <li><strong>Variando el ángulo (θ):</strong> Haciendo girar una espira dentro de un campo magnético constante (principio de los generadores eléctricos y alternadores).</li>
        </ol>
      </div>
    </details>

    <!-- Acordeón 3: Trucos y Consejos para Resolver Problemas Rápido -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/70 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300">3</span>
          Trucos y Consejos para Resolver Problemas Rápido
        </span>
        <i class="fas fa-chevron-down text-xs text-slate-600 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <div class="bg-violet-50/70 p-2.5 rounded-lg border-2 border-fuchsia-300 space-y-1.5">
          <strong class="text-slate-900 block">A. Truco infalible para la Ley de Lenz ("El Conservador")</strong>
          <p>Piensa que la espira es "conservadora" y odia los cambios; siempre intentará mantener el flujo magnético tal como estaba:</p>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong>Si el flujo externo está AUMENTANDO:</strong> La espira crea un campo magnético en sentido opuesto al campo externo para frenar ese aumento.</li>
            <li><strong>Si el flujo externo está DISMINUYENDO:</strong> La espira crea un campo magnético en el mismo sentido que el campo externo para compensar lo que se está perdiendo.</li>
            <li><strong>Regla de la Mano Derecha (RMD):</strong> Una vez que sabes hacia dónde apunta el campo inducido (<strong>B<sub>ind</sub></strong>), apunta el pulgar de tu mano derecha en esa dirección; tus cuatro dedos restantes se curvarán automáticamente en el sentido de la corriente inducida.</li>
          </ul>
        </div>
        <div class="space-y-1.5">
          <strong class="text-slate-900 block">B. Consejos para Cálculo y Análisis</strong>
          <ul class="list-disc pl-4 space-y-1.5">
            <li><strong>Separa magnitud de dirección:</strong> Al calcular con la fórmula de Faraday, ignora el signo negativo para hallar el valor numérico de <strong>ε</strong> (usa <strong>|ε| = N · |ΔΦ<sub>B</sub> / Δt|</strong>). Determina el sentido de la corriente por separado usando la Ley de Lenz para evitar confusiones con signos dobles.</li>
            <li><strong>Cuidado con el ángulo θ:</strong> Si te dan el ángulo entre el campo magnético y el plano de la espira (por ejemplo, <strong>30°</strong>), la fórmula usa el ángulo con la normal (perpendicular), así que debes tomar el complemento (<strong>90° - 30° = 60°</strong>). Si el campo es paralelo a la superficie de la espira, el flujo es cero.</li>
            <li><strong>Velocidad = Más Voltaje:</strong> En aplicaciones reales (como fuentes conmutadas o etiquetas NFC), trabajar a frecuencias muy altas (megahercios) hace que <strong>Δt</strong> sea diminuto, permitiendo inducir voltajes útiles con bobinas pequeñas y ligeras.</li>
            <li><strong>Verifica si el circuito está cerrado:</strong> Siempre habrá una fem inducida (<strong>ε</strong>) cuando cambie el flujo, incluso en un cable abierto; sin embargo, solo circulará corriente inducida (<strong>I = ε / R</strong>) si el camino conductor está cerrado.</li>
          </ul>
        </div>
      </div>
    </details>
  </div>
</div>`,
  ejercicioPregunta: "¿Qué indica el signo negativo en la ecuación de la Ley de Faraday (ε = -dΦB/dt)?",
  opciones: [
    "Que la corriente inducida siempre fluye en sentido horario",
    "Que la fem inducida se opone al cambio del flujo magnético que la produce (Ley de Lenz)",
    "Que el campo magnético disminuye exponencialmente",
    "Que no existe pérdida de energía por efecto Joule"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      pregunta: "¿Qué indica el signo negativo en la ecuación de la Ley de Faraday (ε = -dΦB/dt)?",
      opciones: [
        "Que la corriente inducida siempre fluye en sentido horario",
        "Que la fem inducida se opone al cambio del flujo magnético que la produce (Ley de Lenz)",
        "Que el campo magnético disminuye exponencialmente",
        "Que no existe pérdida de energía por efecto Joule"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué ocurre en una espira conductora cerrada si el flujo magnético que la atraviesa permanece completamente constante en el tiempo?",
      opciones: [
        "Se induce una corriente máxima",
        "No se induce fuerza electromotriz (ε = 0)",
        "Se invierte la polaridad magnética",
        "Aumenta la resistencia eléctrica"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál es la unidad de medida del flujo magnético ΦB en el Sistema Internacional?",
      opciones: [
        "Weber (Wb)",
        "Faradio (F)",
        "Ohmio (Ω)",
        "Coulomb (C)"
      ],
      respuestaCorrecta: 0
    },
    {
      pregunta: "En una bobina de N espiras, ¿cómo afecta duplicar la rapidez con la que varía el flujo magnético a la fem inducida?",
      opciones: [
        "La fem inducida se reduce a la mitad",
        "La fem inducida se duplica",
        "La fem inducida permanece igual",
        "La fem inducida se anula"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál de los siguientes dispositivos de TIC y electrónica opera directamente bajo el principio de inducción electromagnética?",
      opciones: [
        "Una resistencia de carbón fija",
        "Un transformador eléctrico y las antenas RFID/NFC",
        "Un diodo LED indicador",
        "Una batería alcalina en reposo"
      ],
      respuestaCorrecta: 1
    }
  ],
  quiz: [
    {
      pregunta: "¿Qué indica el signo negativo en la ecuación de la Ley de Faraday (ε = -dΦB/dt)?",
      opciones: [
        "Que la corriente inducida siempre fluye en sentido horario",
        "Que la fem inducida se opone al cambio del flujo magnético que la produce (Ley de Lenz)",
        "Que el campo magnético disminuye exponencialmente",
        "Que no existe pérdida de energía por efecto Joule"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué ocurre en una espira conductora cerrada si el flujo magnético que la atraviesa permanece completamente constante en el tiempo?",
      opciones: [
        "Se induce una corriente máxima",
        "No se induce fuerza electromotriz (ε = 0)",
        "Se invierte la polaridad magnética",
        "Aumenta la resistencia eléctrica"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál es la unidad de medida del flujo magnético ΦB en el Sistema Internacional?",
      opciones: [
        "Weber (Wb)",
        "Faradio (F)",
        "Ohmio (Ω)",
        "Coulomb (C)"
      ],
      respuestaCorrecta: 0
    },
    {
      pregunta: "En una bobina de N espiras, ¿cómo afecta duplicar la rapidez con la que varía el flujo magnético a la fem inducida?",
      opciones: [
        "La fem inducida se reduce a la mitad",
        "La fem inducida se duplica",
        "La fem inducida permanece igual",
        "La fem inducida se anula"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál de los siguientes dispositivos de TIC y electrónica opera directamente bajo el principio de inducción electromagnética?",
      opciones: [
        "Una resistencia de carbón fija",
        "Un transformador eléctrico y las antenas RFID/NFC",
        "Un diodo LED indicador",
        "Una batería alcalina en reposo"
      ],
      respuestaCorrecta: 1
    }
  ]
};
