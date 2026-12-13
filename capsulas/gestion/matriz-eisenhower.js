export default {

    "titulo": "Matriz de Eisenhower: priorizar lo urgente y lo importante",
    "area": "Gestión, innovación y administración tecnológica",
    "duracion": "9 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Administración del tiempo",
        "Priorización",
        "Productividad"
    ],
    "explicacion": "Cuando todo parece urgente, es difícil decidir por dónde empezar. La matriz de Eisenhower ayuda a ordenar las tareas con dos preguntas: ¿es urgente? y ¿es importante?<br><br>Las respuestas dejan cuatro cuadrantes: lo urgente e importante se hace primero; lo importante pero no urgente se programa; lo urgente pero poco importante se delega; y lo que no es urgente ni importante se elimina. La cápsula muestra cada cuadrante con ejemplos de la vida académica y laboral.<br><br>Incluye un ejercicio de arrastrar y soltar y una actividad para armar tu propia matriz. Corresponde a Habilidades Gerenciales y sirve para organizar entregas, proyectos y tiempo personal.",
    "recursoHtml": "<img src=\"assets/visuales/gestion/matrizeisenhower.png\" alt=\"Infografía de la matriz de Eisenhower\" class=\"w-full rounded-xl border border-slate-200\">",
    "quiz": [
        {
            "pregunta": "¿Qué dos criterios usa la matriz de Eisenhower para clasificar tareas?",
            "opciones": [
                "Dificultad y duración",
                "Urgencia e importancia",
                "Prioridad y color",
                "Costo y tiempo"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: la matriz cruza lo urgente con lo importante.",
            "retroalimentacionIncorrecta": "La matriz clasifica con dos preguntas: ¿es urgente? y ¿es importante?"
        },
        {
            "pregunta": "Una tarea es urgente e importante. ¿Qué se hace con ella?",
            "opciones": [
                "Delegarla",
                "Programarla para después",
                "Eliminarla",
                "Hacerla primero"
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: lo urgente e importante se atiende de inmediato.",
            "retroalimentacionIncorrecta": "Si es urgente e importante, se hace primero."
        },
        {
            "pregunta": "Una tarea es importante pero no urgente. ¿Qué se hace?",
            "opciones": [
                "Hacerla ya",
                "Eliminarla",
                "Programarla",
                "Delegarla"
            ],
            "respuestaCorrecta": 2,
            "retroalimentacionCorrecta": "Correcto: se agenda una fecha para hacerla con calma.",
            "retroalimentacionIncorrecta": "Lo importante que no es urgente se programa."
        },
        {
            "pregunta": "Una tarea es urgente pero poco importante. ¿Qué se hace?",
            "opciones": [
                "Eliminarla",
                "Delegarla",
                "Programarla",
                "Hacerla primero"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: si otra persona puede hacerla, se delega.",
            "retroalimentacionIncorrecta": "Lo urgente poco importante se delega."
        },
        {
            "pregunta": "Una tarea no es urgente ni importante. ¿Qué se hace?",
            "opciones": [
                "Delegarla",
                "Eliminarla",
                "Hacerla primero",
                "Programarla"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: lo que no aporta ni apremia se elimina de la lista.",
            "retroalimentacionIncorrecta": "Lo que no es urgente ni importante se elimina."
        }
    ],
    "referencias": [
        {
            "titulo": "TechTarget. (s. f.). <i>Eisenhower matrix</i>.",
            "url": "https://www.techtarget.com/whatis/definition/Eisenhower-Matrix"
        },
        {
            "titulo": "Tronier, R. (2026, 9 de julio). <i>The Eisenhower matrix: How to prioritize your to-do list [2026]</i>. Asana.",
            "url": "https://asana.com/resources/eisenhower-matrix"
        }
    ],
    "imagenPortada": "assets/images/portadas/portada-matriz-eisenhower.png",
    "mostrarPortadaCatalogo": true,
    "imagenAlt": "Matriz de dos por dos con los cuadrantes hacer, programar, delegar y eliminar",

    practicaUrl: "assets/visuales/gestion/matriz-eisenhower.html",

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
