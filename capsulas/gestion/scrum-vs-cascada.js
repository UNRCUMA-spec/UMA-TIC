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
    "explicacion": "Elegir cómo organizar un proyecto es una de las primeras decisiones de quien lo coordina. Dos enfoques muy conocidos son la cascada, que avanza por fases en secuencia, y Scrum, que trabaja en ciclos cortos llamados Sprints.<br><br>En el enfoque en cascada (waterfall) el proyecto avanza por fases en secuencia: requisitos, diseño, implementación, pruebas, despliegue y mantenimiento. Cada fase termina antes de que empiece la siguiente.<br><br>Scrum es un marco ligero que ayuda a generar valor mediante soluciones adaptativas a problemas complejos. En lugar de una sola entrega al final, el trabajo se divide en Sprints de un mes o menos, y cada uno produce un avance utilizable.<br><br>En Scrum participan tres responsabilidades: el Product Owner, que ordena y maximiza el valor del producto; el Scrum Master, que ayuda al equipo a aplicar Scrum; y los Developers, que construyen el producto. Los eventos son el Sprint, la planeación, el Scrum diario (15 minutos), la revisión y la retrospectiva.<br><br>La cascada funciona bien cuando el objetivo final está bien definido y es poco probable que cambie. Su límite es que los cambios son costosos después de cerrar una fase, la retroalimentación llega tarde y un retraso se propaga a todo el calendario.<br><br>Ejemplo: para una app escolar con requisitos poco claros, Scrum permite entregar una primera versión al terminar el primer Sprint y ajustarla con la opinión de los estudiantes. Ningún enfoque es mejor en todos los casos; depende de qué tan estables sean los requisitos.",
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
