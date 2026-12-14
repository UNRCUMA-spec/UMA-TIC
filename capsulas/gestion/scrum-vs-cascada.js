export default {

    "titulo": "Scrum o cascada: cómo organizar un proyecto",
    "area": "Gestión, innovación y administración tecnológica",
    "duracion": "7 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Scrum",
        "Cascada",
        "Metodologías ágiles",
        "Administración de proyectos",
        "Gestión"
    ],
    "explicacion": "Elegir cómo organizar un proyecto es una de las primeras decisiones de quien lo coordina. Dos enfoques muy conocidos son la cascada, que avanza por fases en secuencia, y Scrum, que trabaja en ciclos cortos llamados Sprints.<br><br>Esta cápsula explica en qué consiste cada uno, qué responsabilidades y eventos tiene Scrum, y cuáles son las ventajas y los límites de la cascada. Se compara con un ejemplo sencillo y se termina con la idea central: el enfoque adecuado depende de qué tan claros y estables sean los requisitos.<br><br>Al final hay un ejercicio de relacionar conceptos, cinco preguntas de repaso con retroalimentación y las referencias consultadas. Está pensada para estudiantes de la LTIC que apenas inician en administración de proyectos.",
    "recursoHtml": "<img src=\"assets/visuales/gestion/scrum-vs-cascada-infografia.png\" alt=\"Infografía: Scrum o cascada: cómo organizar un proyecto\" class=\"w-full rounded-xl border border-slate-200\">",
    "quiz": [
        {
            "pregunta": "¿Cuál es la duración máxima de un Sprint en Scrum?",
            "opciones": [
                "Quince minutos",
                "Un mes",
                "Una semana exacta",
                "Seis meses"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: los Sprints son eventos de duración fija de un mes o menos.",
            "retroalimentacionIncorrecta": "La Guía de Scrum indica que un Sprint dura un mes o menos. Los quince minutos corresponden al Scrum diario."
        },
        {
            "pregunta": "¿Cuál es el orden típico de las fases en el enfoque en cascada?",
            "opciones": [
                "Pruebas, requisitos, diseño, implementación y despliegue",
                "Requisitos, diseño, implementación, pruebas, despliegue y mantenimiento",
                "Diseño, despliegue, requisitos y pruebas",
                "Sprints repetidos hasta terminar"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: cada fase termina antes de empezar la siguiente (Laoyan, 2026).",
            "retroalimentacionIncorrecta": "En cascada las fases siguen una secuencia fija, empezando por los requisitos y terminando con el mantenimiento."
        },
        {
            "pregunta": "¿Qué enfoque suele convenir cuando el objetivo final está bien definido y es poco probable que cambie?",
            "opciones": [
                "Ninguno de los dos",
                "Cascada",
                "El que tenga menos reuniones",
                "Scrum, siempre"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: la cascada se adapta a objetivos bien definidos y estables.",
            "retroalimentacionIncorrecta": "La cascada encaja cuando los requisitos están claros y estables. Con requisitos cambiantes suele convenir Scrum."
        },
        {
            "pregunta": "¿Cuáles son las tres responsabilidades de Scrum?",
            "opciones": [
                "Analista, tester y diseñador",
                "Product Owner, Scrum Master y Developers",
                "Gerente, cliente y programador",
                "Sponsor, Product Owner y auditor"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: son las tres responsabilidades del Equipo Scrum.",
            "retroalimentacionIncorrecta": "Las tres responsabilidades de Scrum son el Product Owner, el Scrum Master y los Developers."
        },
        {
            "pregunta": "¿Qué es un Incremento en Scrum?",
            "opciones": [
                "La lista de errores encontrados",
                "Una reunión de cierre",
                "Un avance concreto y utilizable hacia el objetivo del producto",
                "El plan completo del proyecto"
            ],
            "respuestaCorrecta": 2,
            "retroalimentacionCorrecta": "Correcto: cada Sprint busca producir al menos un Incremento utilizable.",
            "retroalimentacionIncorrecta": "Un Incremento es un avance concreto del producto, no un plan ni una reunión."
        }
    ],
    "referencias": [
        {
            "titulo": "Laoyan, S. (2026, 5 de septiembre). <i>Waterfall project management methodology</i>. Asana.",
            "url": "https://asana.com/resources/waterfall-project-management-methodology"
        },
        {
            "titulo": "Schwaber, K. y Sutherland, J. (2020). <i>The Scrum Guide</i>. Scrum Guides.",
            "url": "https://www.scrumguides.org/scrum-guide.html"
        }
    ],
    "imagenPortada": "assets/images/portadas/portada-scrum-vs-cascada.png",
    "mostrarPortadaCatalogo": true,
    "imagenAlt": "Comparación entre las fases en secuencia de la cascada y los Sprints repetidos de Scrum",

    practicaUrl: "assets/visuales/gestion/scrum-vs-cascada.html",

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
