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
    "explicacion": "Muchas personas que coordinan equipos creen que delegar es repartir tareas. En realidad, delegar es asignar la responsabilidad de un resultado y dar a la persona la autoridad, los recursos y el apoyo para lograrlo.<br><br>Delegar es asignar la responsabilidad de un resultado, no solo repartir tareas. Quien delega confía en que otra persona haga el trabajo y le da la autoridad que necesita para lograrlo.<br><br>Delegar libera tiempo para planear y dar seguimiento, y además desarrolla a las personas del equipo, porque les da oportunidades de aprender y demuestra confianza en ellas.<br><br>Primero, define el proyecto: qué resultado se espera y para cuándo. Segundo, elige a la persona adecuada según sus habilidades y su interés; se considera el paso más importante, y no conviene decidir solo por quién tiene más tiempo o está más cerca.<br><br>Tercero, conversa: escucha ideas y asegúrate de que ambos sepan qué se espera y cómo se evaluará. Cuarto, revisa el avance en momentos acordados, sin vigilar cada paso (microgestión). Quinto, reconoce a las personas y su logro.<br><br>Una idea clave: delegar no es abandonar. Quien delega da los recursos y el apoyo necesarios, sigue atento al avance y comparte la responsabilidad del resultado.",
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
