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
    "explicacion": "Una organización puede comprar mucha tecnología y aun así no obtener beneficios si nadie define quién decide, con qué criterios y quién responde por los resultados. El gobierno de TI resuelve ese problema: es el sistema que asigna decisiones y responsabilidades para que la tecnología apoye los objetivos del negocio.<br><br>La cápsula distingue entre gobierno (dirigir y supervisar) y gestión (ejecutar y operar), y presenta tres marcos de referencia: COBIT, de ISACA, que alinea los objetivos de TI con los del negocio; ITIL, enfocado en servicios; e ISO/IEC 38500, un estándar de gobierno. Incluye un ejemplo de una decisión de inversión en un sistema nuevo.<br><br>Al final hay un ejercicio de arrastrar y soltar con cuatro descripciones y seis fichas, dos de ellas distractores. Corresponde al Seminario de Gobierno de Tecnologías de la Información y da el vocabulario básico para leer documentos de políticas y auditorías de TI.",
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

    // Coloca el botón de la práctica interactiva justo después del ejercicio (sección 3).
    activar(contenedor) {
        const ejercicio = contenedor.querySelector('.practice-question')?.closest('.space-y-3, section');
        if (!ejercicio || contenedor.querySelector('[data-practica-interactiva]')) return;
        const enlace = document.createElement('a');
        enlace.href = this.practicaUrl;
        enlace.target = '_blank';
        enlace.rel = 'noopener';
        enlace.dataset.practicaInteractiva = '';
        enlace.className = 'mt-4 inline-block rounded-lg px-4 py-2 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-900';
        enlace.textContent = 'Abrir la práctica interactiva';
        ejercicio.insertAdjacentElement('afterend', enlace);
    }
};
