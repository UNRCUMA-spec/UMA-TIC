export default {

    "titulo": "Gobierno de TI: quién decide sobre la tecnología",
    "area": "Gestión, innovación y administración tecnológica",
    "duracion": "6 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Gobierno de TI",
        "COBIT",
        "ITIL",
        "Alineación estratégica",
        "Gestión"
    ],
    "explicacion": "Una organización puede comprar mucha tecnología y aun así no obtener beneficios si nadie define quién decide, con qué criterios y quién responde por los resultados. El gobierno de TI resuelve ese problema: es el sistema que asigna decisiones y responsabilidades para que la tecnología apoye los objetivos del negocio.<br><br>El gobierno de TI (también llamado gobernanza) es el sistema que define quién toma las decisiones tecnológicas, qué procesos se siguen y quién responde por los resultados.<br><br>Su propósito es que la tecnología contribuya a los objetivos de la organización: alinear las inversiones con las prioridades del negocio, controlar riesgos y cumplir con la normatividad.<br><br>El gobierno fija la dirección y supervisa. La gestión se encarga de la ejecución y la operación diaria de los servicios de TI.<br><br>Para apoyarse, las organizaciones usan marcos. COBIT (de ISACA) alinea los objetivos de TI con los del negocio y ayuda a gestionar riesgos. ITIL reúne buenas prácticas para gestionar servicios de TI. ISO/IEC 38500 es un estándar internacional de gobierno de TI.<br><br>Ejemplo: el comité de dirección decide invertir en un sistema nuevo solo si apoya una meta del negocio (gobierno); el área de TI lo implementa y lo mantiene funcionando (gestión).",
    "recursoHtml": "<img src=\"assets/visuales/gestion/gobierno-de-ti-infografia.png\" alt=\"Infografía: Gobierno de TI: quién decide sobre la tecnología\" class=\"w-full rounded-xl border border-slate-200\">",
    "quiz": [
        {
            "pregunta": "¿Qué define el gobierno de TI?",
            "opciones": [
                "Qué computadoras comprar este mes",
                "Quién toma las decisiones tecnológicas y quién responde por ellas",
                "Cómo reparar equipos",
                "Cómo programar una aplicación"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: asigna decisiones y responsabilidades.",
            "retroalimentacionIncorrecta": "El gobierno de TI define quién decide y quién rinde cuentas sobre la tecnología."
        },
        {
            "pregunta": "¿De qué se encarga la gestión de TI?",
            "opciones": [
                "De la ejecución y la operación diaria de los servicios",
                "De fijar la estrategia de la empresa",
                "De aprobar el presupuesto anual",
                "De elegir a los directivos"
            ],
            "respuestaCorrecta": 0,
            "retroalimentacionCorrecta": "Correcto: la gestión planea, ejecuta y opera.",
            "retroalimentacionIncorrecta": "La gestión ejecuta y opera; el gobierno dirige y supervisa."
        },
        {
            "pregunta": "¿Qué marco de ISACA alinea los objetivos de TI con los del negocio?",
            "opciones": [
                "HTML",
                "COBIT",
                "ITIL",
                "Scrum"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: COBIT vincula las metas de TI con las de la organización.",
            "retroalimentacionIncorrecta": "El marco de ISACA para gobierno y gestión de TI es COBIT."
        },
        {
            "pregunta": "¿Qué reúne buenas prácticas para gestionar servicios de TI?",
            "opciones": [
                "Excel",
                "ITIL",
                "SQL",
                "COBIT"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: ITIL se centra en la gestión de servicios de TI.",
            "retroalimentacionIncorrecta": "ITIL es el conjunto de buenas prácticas para servicios de TI."
        },
        {
            "pregunta": "¿Cuál es el propósito principal del gobierno de TI?",
            "opciones": [
                "Que la tecnología apoye los objetivos del negocio",
                "Reducir el personal de la empresa",
                "Evitar usar software",
                "Comprar la tecnología más moderna"
            ],
            "respuestaCorrecta": 0,
            "retroalimentacionCorrecta": "Correcto: busca alinear tecnología y negocio, controlando riesgos.",
            "retroalimentacionIncorrecta": "El propósito es que la tecnología contribuya a los objetivos de la organización."
        }
    ],
    "referencias": [
        {
            "titulo": "Atlassian. (s. f.). <i>¿Qué es la gobernanza de TI? Principios clave y cómo funciona</i>.",
            "url": "https://www.atlassian.com/es/itsm/it-governance"
        },
        {
            "titulo": "White, S. K. (2023, 12 de junio). <i>COBIT, un marco para la alineación y la gobernanza</i>. CIO.",
            "url": "https://www.cio.com/article/1314368/cobit-un-marco-para-la-alineacion-y-la-gobernanza.html"
        }
    ],
    "imagenPortada": "assets/images/portadas/portada-gobierno-de-ti.png",
    "mostrarPortadaCatalogo": true,
    "imagenAlt": "Esquema con el gobierno de TI y la gestión de TI conectados con los objetivos del negocio",

    practicaUrl: "assets/visuales/gestion/gobierno-de-ti.html",

    // Sustituye el bloque de preguntas por el acceso a la pantalla de ejercicios:
    // todas las actividades (preguntas de repaso y práctica interactiva) viven allí.
    activar(contenedor) {
        const bloque = contenedor.querySelector('.practice-question')?.closest('#capsula-preguntas, .space-y-3, section');
        if (!bloque || contenedor.querySelector('[data-practica-interactiva]')) return;
        const texto = 'Pon a prueba lo aprendido en la pantalla de ejercicios: ahí están las actividades interactivas y las preguntas de repaso con retroalimentación.';
        const enlace = document.createElement('a');
        enlace.href = this.practicaUrl;
        enlace.target = '_blank';
        enlace.rel = 'noopener';
        enlace.dataset.practicaInteractiva = '';
        enlace.textContent = 'Ir a los ejercicios';
        if (bloque.id === 'capsula-preguntas') {
            // Vista rediseñada: conserva el encabezado de sección.
            bloque.innerHTML = `
                <div class="capsule-section-heading">
                    <span class="capsule-section-number">03</span>
                    <div>
                        <p class="text-xs font-bold uppercase tracking-[0.16em] text-vino-700">Practica lo aprendido</p>
                        <h2 class="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">Ejercicios</h2>
                    </div>
                </div>
                <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p class="text-sm leading-relaxed text-slate-700">${texto}</p></div>`;
            enlace.className = 'mt-4 inline-block rounded-lg px-4 py-2 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-900';
            bloque.querySelector('div.rounded-2xl').appendChild(enlace);
        } else {
            // Vista anterior.
            bloque.innerHTML = `
                <h3 class="text-base font-bold text-vino-900 flex items-center">
                    <span class="bg-vino-800 text-white rounded-full w-6 h-6 inline-flex items-center justify-center text-xs mr-2">3</span>
                    Ejercicios
                </h3>
                <div class="pl-8 space-y-3"><p class="text-sm text-slate-700 leading-relaxed">${texto}</p></div>`;
            enlace.className = 'mt-2 ml-8 inline-block rounded-lg px-4 py-2 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-900';
            bloque.appendChild(enlace);
        }
    }
};
