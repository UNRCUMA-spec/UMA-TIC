export default {
  vista: "redisenada",
  titulo: "Inducción Electromagnética: Ley de Faraday y Ley de Lenz",
  area: "Matemáticas y ciencias básicas",
  subarea: "Electricidad y Magnetismo",
  duracion: "12 min",
  nivel: "Avanzado",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/ley-faraday-lentz.jpg",
  temaColor: {
    "primario": "fuchsia",
    "secundario": "violet",
    "acento": "cyan",
    "destacado": "amber",
    "gradienteFondo": "from-fuchsia-50 via-violet-50 to-cyan-50",
    "bordePrincipal": "border-fuchsia-400"
  },
  tags: [
    "Electricidad y Magnetismo",
    "Inducción",
    "Faraday",
    "Lenz",
    "Telecomunicaciones",
    "TIC"
  ],
  competenciaTemaCentral: "Electricidad y Magnetismo / Flujo magnético, inducción de fem (Faraday) y sentido de oposición (Lenz)",
  objetivoAprendizaje: "Analizar la generación de fuerza electromotriz inducida por variación del flujo magnético y determinar el sentido de la corriente inducida mediante la Ley de Lenz en un lapso de 12 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/ley-faraday-lentz.jpg"
        alt="Principio de Inducción Electromagnética: imán en movimiento y corriente inducida"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      La <strong class="text-fuchsia-800">inducción electromagnética</strong> explica cómo campos magnéticos variables generan corriente eléctrica en conductores (principio de transformadores, fuentes conmutadas y etiquetas <strong class="text-violet-800">RFID/NFC</strong> en <strong class="text-cyan-800">TIC</strong>).
    </p>
    <p>
      Para que exista corriente inducida en una espira o bobina de <code>N</code> vueltas debe ocurrir un <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">cambio en el tiempo</span> del flujo magnético. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "zVzWm1f9JD4",
  videoTitulo: "INDUCCIÓN ELECTROMAGNÉTICA Resumen y Ejemplos: Ley de Faraday-Lenz, FEM en espira y Flujo Magnético",
  urlVideo: "https://www.youtube.com/embed/zVzWm1f9JD4",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · Flujo Φ_B · Ley de Faraday · Ley de Lenz</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Inducción Electromagnética: Ley de Faraday y Ley de Lenz
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Explora las fórmulas, los 3 mecanismos de inducción y los trucos prácticos para resolver problemas de Faraday y Lenz.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Conceptos Fundamentales y Fórmulas
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Para que exista corriente inducida en una espira o bobina de <strong>N</strong> vueltas, debe ocurrir un cambio en el tiempo. Un campo magnético estático, por muy fuerte que sea, no induce corriente.</p>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Flujo Magnético (Φ<sub>B</sub>):</strong> Mide la cantidad de líneas de campo magnético (<strong>B</strong>) que atraviesan perpendicularmente un área (<strong>A</strong>) en <strong>Weber (Wb)</strong>:
            <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
              Φ<sub>B</sub> = B · A · cos(θ)
            </div>
            donde <strong>θ</strong> es el ángulo entre el campo magnético y el vector normal (perpendicular) a la superficie.
          </li>
          <li><strong class="text-violet-800">Ley de Inducción de Faraday:</strong> Establece que la fem inducida (<strong>ε</strong>) depende de qué tan rápido cambie el flujo magnético:
            <div class="bg-gradient-to-r from-fuchsia-50 to-cyan-50 p-2.5 rounded-lg border-2 border-violet-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
              ε = -N · (dΦ<sub>B</sub> / dt)
            </div>
          </li>
          <li><strong class="text-cyan-800">Ley de Lenz (El signo negativo):</strong> La corriente inducida siempre fluye en un sentido tal que genera su propio campo magnético (<strong>B<sub>ind</sub></strong>) para oponerse al cambio en el flujo externo (<strong>ΔΦ<sub>B</sub></strong>).</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Las 3 Formas de Inducir Corriente
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>Según la ecuación <strong>Φ<sub>B</sub> = B · A · cos(θ)</strong>, puedes generar electricidad variando cualquiera de estos tres factores en el tiempo:</p>
        <ol class="list-decimal pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Variando el campo magnético (B):</strong> Acercando o alejando un imán, o usando corriente alterna en una bobina primaria (principio de transformadores y fuentes conmutadas).</li>
          <li><strong class="text-violet-800">Variando el área (A):</strong> Estirando, encogiendo o deslizando una varilla conductora sobre rieles dentro de un campo magnético.</li>
          <li><strong class="text-cyan-800">Variando el ángulo (θ):</strong> Haciendo girar una espira dentro de un campo magnético constante (principio de los generadores eléctricos y alternadores).</li>
        </ol>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Trucos y Consejos para Resolver Problemas Rápido
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <div class="bg-fuchsia-50/60 p-2.5 rounded-lg border border-fuchsia-200 space-y-1.5">
          <strong class="text-fuchsia-900 block">A. Truco infalible para la Ley de Lenz ("El Conservador")</strong>
          <p>Piensa que la espira es "conservadora" y se opone a los cambios en el flujo magnético:</p>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong>Si el flujo externo está AUMENTANDO:</strong> La espira crea un campo magnético en sentido opuesto al campo externo para frenar ese aumento.</li>
            <li><strong>Si el flujo externo está DISMINUYENDO:</strong> La espira crea un campo magnético en el mismo sentido que el campo externo para compensar la pérdida.</li>
            <li><strong>Regla de la Mano Derecha (RMD):</strong> Apunta el pulgar de tu mano derecha en la dirección de <strong>B<sub>ind</sub></strong>; tus dedos se curvarán en el sentido de la corriente inducida.</li>
          </ul>
        </div>
        <div class="space-y-1.5">
          <strong class="text-violet-900 block">B. Consejos para Cálculo y Análisis</strong>
          <ul class="list-disc pl-4 space-y-1.5">
            <li><strong>Separa magnitud de dirección:</strong> Calcula la magnitud con <strong>|ε| = N · |ΔΦ<sub>B</sub> / Δt|</strong> y determina el sentido por separado con la Ley de Lenz.</li>
            <li><strong>Cuidado con el ángulo θ:</strong> Es el ángulo respecto a la normal de la superficie. Si el campo es paralelo al plano de la espira (normal a 90°), el flujo es cero.</li>
            <li><strong>Circuito cerrado para corriente:</strong> El cambio de flujo induce una fem (<strong>ε</strong>), pero solo circulará corriente (<strong>I = ε / R</strong>) si el circuito está cerrado.</li>
          </ul>
        </div>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="faraday-lenz">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>¿Qué indica el signo negativo en la ecuación de la Ley de Faraday (<code>ε = -N · dΦ<sub>B</sub>/dt</code>)?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="false" data-feedback="Incorrecto. El sentido depende de si el flujo aumenta o disminuye y de la orientación, no siempre es horario." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Que la corriente inducida siempre fluye en sentido horario</button>
        <button type="button" data-opcion="1" data-correcta="true" data-feedback="¡Correcto! El signo negativo expresa la Ley de Lenz: oposición al cambio en el flujo magnético." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Que la fem inducida se opone al cambio del flujo magnético (Ley de Lenz)</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. No describe una disminución exponencial del campo." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Que el campo magnético disminuye exponencialmente</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. Revisa la Ley de Lenz y la oposición al cambio de flujo." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Que no existe pérdida de energía por efecto Joule</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para determinar el sentido de la corriente inducida con Lenz y RMD:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="l3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Aplicar la Regla de la Mano Derecha apuntando el pulgar hacia <code>B<sub>ind</sub></code> para hallar el sentido de la corriente.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="l1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Identificar la dirección del campo magnético externo y si el flujo <code>Φ<sub>B</sub></code> aumenta o disminuye.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="l2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Determinar la dirección del campo inducido <code>B<sub>ind</sub></code> que se opone al cambio del flujo.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Si el flujo magnético que atraviesa una espira permanece constante en el tiempo, se induce una fuerza electromotriz distinta de cero.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="false" data-feedback="Incorrecto. Si dΦ_B/dt = 0, entonces ε = 0 (no hay fem inducida)." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="true" data-feedback="¡Correcto! Sin variación del flujo magnético en el tiempo, ε = 0." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la magnitud, unidad o aplicación correspondiente a cada concepto:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Flujo magnético Φ<sub>B</sub>:</span>
          <select data-concepto="Flujo magnético Φ_B" data-ans="a" aria-label="Relacionar Flujo magnético" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Se mide en Weber (Wb) y vale B · A · cos(θ)</option>
            <option value="b">Opone el campo inducido al cambio de flujo</option>
            <option value="c">Transformadores y antenas RFID/NFC</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Ley de Lenz:</span>
          <select data-concepto="Ley de Lenz" data-ans="b" aria-label="Relacionar Ley de Lenz" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Se mide en Weber (Wb) y vale B · A · cos(θ)</option>
            <option value="b">Opone el campo inducido al cambio de flujo</option>
            <option value="c">Transformadores y antenas RFID/NFC</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Aplicaciones TIC:</span>
          <select data-concepto="Aplicaciones TIC" data-ans="c" aria-label="Relacionar Aplicaciones TIC" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Se mide en Weber (Wb) y vale B · A · cos(θ)</option>
            <option value="b">Opone el campo inducido al cambio de flujo</option>
            <option value="c">Transformadores y antenas RFID/NFC</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Si el flujo magnético a través de una espira de <code>1</code> vuelta varía a razón de <code>4 Wb/s</code>, ¿cuál es la magnitud de la fem inducida (en voltios)?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="4" placeholder="Escribe el número..." aria-label="Magnitud de la fem inducida" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! |ε| = 1 · 4 = 4 V." data-err="Inténtalo de nuevo (aplica |ε| = N · |ΔΦ_B / Δt|)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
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
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] ¿Qué indica el signo negativo en la ecuación de la Ley de Faraday (ε = -dΦB/dt)?",
      "opciones": [
        "Que la corriente inducida siempre fluye en sentido horario",
        "Que la fem inducida se opone al cambio del flujo magnético que la produce (Ley de Lenz)",
        "Que el campo magnético disminuye exponencialmente",
        "Que no existe pérdida de energía por efecto Joule"
      ],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para determinar el sentido de la corriente inducida",
      "instrucciones": "Ordena la aplicación de la Ley de Lenz y la Regla de la Mano Derecha.",
      "items": [
        { "id": "l3", "texto": "Aplicar la Regla de la Mano Derecha apuntando el pulgar hacia B_ind para hallar el sentido de la corriente." },
        { "id": "l1", "texto": "Identificar la dirección del campo magnético externo y si el flujo Φ_B aumenta o disminuye." },
        { "id": "l2", "texto": "Determinar la dirección del campo inducido B_ind que se opone al cambio del flujo." }
      ],
      "respuestaCorrecta": ["l1", "l2", "l3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Si el flujo magnético que atraviesa una espira permanece constante en el tiempo, se induce una fem distinta de cero.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada concepto con su unidad, ley o aplicación:",
      "pares": [
        { "concepto": "Flujo magnético Φ_B", "definicion": "Se mide en Weber (Wb) y vale B · A · cos(θ)" },
        { "concepto": "Ley de Lenz", "definicion": "Opone el campo inducido al cambio de flujo" },
        { "concepto": "Aplicaciones TIC", "definicion": "Transformadores y antenas RFID/NFC" }
      ],
      "respuestaCorrecta": {
        "Flujo magnético Φ_B": "Se mide en Weber (Wb) y vale B · A · cos(θ)",
        "Ley de Lenz": "Opone el campo inducido al cambio de flujo",
        "Aplicaciones TIC": "Transformadores y antenas RFID/NFC"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] Si el flujo magnético a través de una espira de 1 vuelta varía a razón de 4 Wb/s, ¿cuál es la magnitud de la fem inducida (en voltios)?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "4"
    }
  ],
  quiz: [
    {
      "pregunta": "¿Qué indica el signo negativo en la ecuación de la Ley de Faraday (ε = -dΦB/dt)?",
      "opciones": [
        "Que la corriente inducida siempre fluye en sentido horario",
        "Que la fem inducida se opone al cambio del flujo magnético que la produce (Ley de Lenz)",
        "Que el campo magnético disminuye exponencialmente",
        "Que no existe pérdida de energía por efecto Joule"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Qué ocurre en una espira conductora cerrada si el flujo magnético que la atraviesa permanece completamente constante en el tiempo?",
      "opciones": [
        "Se induce una corriente máxima",
        "No se induce fuerza electromotriz (ε = 0)",
        "Se invierte la polaridad magnética",
        "Aumenta la resistencia eléctrica"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cuál es la unidad de medida del flujo magnético ΦB en el Sistema Internacional?",
      "opciones": [
        "Weber (Wb)",
        "Faradio (F)",
        "Ohmio (Ω)",
        "Coulomb (C)"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "En una bobina de N espiras, ¿cómo afecta duplicar la rapidez con la que varía el flujo magnético a la fem inducida?",
      "opciones": [
        "La fem inducida se reduce a la mitad",
        "La fem inducida se duplica",
        "La fem inducida permanece igual",
        "La fem inducida se anula"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cuál de los siguientes dispositivos de TIC y electrónica opera directamente bajo el principio de inducción electromagnética?",
      "opciones": [
        "Una resistencia de carbón fija",
        "Un transformador eléctrico y las antenas RFID/NFC",
        "Un diodo LED indicador",
        "Una batería alcalina en reposo"
      ],
      "respuestaCorrecta": 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "En Φ_B = B · A · cos(θ), ¿qué representa el ángulo θ?",
      "opciones": [
        "A) El ángulo entre B y el vector normal a la superficie",
        "B) El ángulo de fase de la corriente alterna",
        "C) La inclinación de la bobina respecto a tierra"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si el flujo magnético externo que atraviesa una espira está aumentando, la espira tiende a generar un campo inducido:",
      "opciones": [
        "A) En sentido opuesto al aumento del flujo externo",
        "B) Siempre hacia arriba sin importar el campo",
        "C) Nulo en todo momento"
      ],
      "respuestaCorrecta": 0
    }
  ]
};
