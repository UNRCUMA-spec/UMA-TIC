export default {

    "titulo": "Delegar con eficacia: asignar resultados, no solo tareas",
    "area": "Gestión, innovación y administración tecnológica",
    "duracion": "6 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Delegación",
        "Liderazgo",
        "Habilidades gerenciales",
        "Equipos",
        "Gestión"
    ],
    "explicacion": "Muchas personas que coordinan equipos creen que delegar es repartir tareas. En realidad, delegar es asignar la responsabilidad de un resultado y dar a la persona la autoridad, los recursos y el apoyo para lograrlo.<br><br>La cápsula explica por qué conviene delegar, presenta cinco pasos prácticos (definir, elegir, conversar, revisar y reconocer) y aclara la diferencia entre dar seguimiento y microgestionar. Se resalta que elegir a la persona adecuada es una decisión clave.<br><br>Incluye un ejercicio para relacionar conceptos, cinco preguntas de repaso con retroalimentación y las referencias consultadas. Es útil para trabajos en equipo y para quienes empiezan a coordinar proyectos.",
    "recursoHtml": "<img src=\"assets/visuales/gestion/delegar-con-eficacia-infografia.png\" alt=\"Infografía: Delegar con eficacia: asignar resultados, no solo tareas\" class=\"w-full rounded-xl border border-slate-200\">",
    "quiz": [
        {
            "pregunta": "¿En qué consiste delegar?",
            "opciones": [
                "En repartir todas las tareas sin dar seguimiento",
                "En asignar la responsabilidad de un resultado",
                "En hacer el trabajo de otra persona",
                "En evitar las reuniones"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: delegar es asignar responsabilidad por un resultado, no solo tareas.",
            "retroalimentacionIncorrecta": "Delegar no es repartir tareas sin más: se asigna la responsabilidad del resultado y la autoridad para lograrlo."
        },
        {
            "pregunta": "Según Gibson, ¿qué paso se considera el más importante al delegar?",
            "opciones": [
                "Elegir siempre a la misma persona",
                "Elegir a la persona adecuada",
                "Elegir a quien tenga más tiempo libre",
                "Elegir a quien esté más cerca del jefe"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: la elección debe basarse en habilidades e interés, no en la carga de trabajo ni en la cercanía.",
            "retroalimentacionIncorrecta": "El artículo señala que elegir a la persona adecuada es probablemente el paso más importante, y no debe decidirse por cercanía o carga."
        },
        {
            "pregunta": "Después de delegar, ¿qué debe hacer quien delegó?",
            "opciones": [
                "Desentenderse por completo",
                "Vigilar cada paso",
                "Revisar el avance y apoyar sin microgestionar",
                "Hacer el trabajo por su cuenta"
            ],
            "respuestaCorrecta": 2,
            "retroalimentacionCorrecta": "Correcto: se acuerdan puntos de revisión y se da apoyo.",
            "retroalimentacionIncorrecta": "Delegar no es abandonar ni microgestionar: se revisan los avances en momentos acordados."
        },
        {
            "pregunta": "¿Qué conviene dejar claro al inicio de una delegación?",
            "opciones": [
                "Quién fue culpable de un error anterior",
                "Solo el nombre de la tarea",
                "Nada, para que la persona improvise",
                "El resultado esperado, la fecha y cómo se evaluará"
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: ambas partes deben saber qué se espera y cómo se medirá.",
            "retroalimentacionIncorrecta": "Antes de empezar hay que acordar el resultado esperado, el plazo y el criterio de evaluación."
        },
        {
            "pregunta": "¿Qué significa la idea «delegar, no abdicar»?",
            "opciones": [
                "Que quien delega sigue dando seguimiento y comparte la responsabilidad del resultado",
                "Que delegar es renunciar al puesto",
                "Que solo se delega a los jefes",
                "Que quien delega ya no es responsable de nada"
            ],
            "respuestaCorrecta": 0,
            "retroalimentacionCorrecta": "Correcto: delegar no libera de la responsabilidad por el resultado.",
            "retroalimentacionIncorrecta": "Abdicar es desentenderse. Delegar implica seguir atento al avance y compartir la responsabilidad."
        }
    ],
    "referencias": [
        {
            "titulo": "Gibson, D. (2015, 23 de febrero). <i>How to delegate successfully</i>. World Economic Forum.",
            "url": "https://www.weforum.org/stories/leadership/how-to-delegate-successfully/"
        },
        {
            "titulo": "Lloyd, S. (2024, 25 de junio). <i>Managers must delegate effectively to develop employees</i>. SHRM.",
            "url": "https://www.shrm.org/topics-tools/news/organizational-employee-development/managers-must-delegate-effectively-to-develop-employees"
        }
    ],
    "imagenPortada": "assets/images/portadas/portada-delegar-con-eficacia.png",
    "mostrarPortadaCatalogo": true,
    "imagenAlt": "Cinco pasos encadenados para delegar: definir, elegir, conversar, revisar y reconocer",

    practicaUrl: "assets/visuales/gestion/delegar-con-eficacia.html",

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
