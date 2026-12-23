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
    "explicacion": "Cuando todo parece urgente, es difícil decidir por dónde empezar. La matriz de Eisenhower ayuda a ordenar las tareas con dos preguntas: ¿es urgente? y ¿es importante?<br><br>Lo <b>urgente</b> exige acción inmediata y tiene consecuencias claras si se espera. Lo <b>importante</b> acerca a tus metas a largo plazo y puede no pedir atención inmediata. La matriz cruza las dos ideas y deja cuatro cuadrantes, cada uno con una acción.<br><br><b>Urgente e importante: hacer primero.</b> Actúa ya; tiene fecha límite cercana y consecuencias claras. <b>Importante, no urgente: programar.</b> Reserva un día y una hora para hacerla; aquí están tus metas a largo plazo. <b>Urgente, no importante: delegar.</b> Pásala a otra persona si se puede, o resuélvela rápido sin dedicarle mucho tiempo. <b>Ni urgente ni importante: eliminar.</b> Quítala de la lista o déjala para el final.<br><br>Un mismo asunto puede cambiar de cuadrante según tu situación, por eso la matriz sirve para decidir, no para memorizar respuestas. Lo urgente llama tu atención; lo importante construye tus metas. Sirve para organizar entregas, proyectos y tiempo personal.",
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
