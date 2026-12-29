export default {

    "titulo": "Ruta crítica: qué actividades fijan la fecha final",
    "area": "Gestión, innovación y administración tecnológica",
    "duracion": "6 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Ruta crítica",
        "CPM",
        "Holgura",
        "Administración de proyectos",
        "Gestión"
    ],
    "explicacion": "Toda persona que coordina un proyecto necesita saber cuáles actividades pueden esperar y cuáles no. La ruta crítica responde esa pregunta: es la secuencia más larga de actividades que dependen unas de otras, y su duración es el tiempo mínimo en que el proyecto puede terminar.<br><br>La ruta crítica es la secuencia más larga de actividades dependientes entre sí. Su duración marca el tiempo mínimo que necesita el proyecto para terminar.<br><br>Si una actividad de esa ruta se atrasa un día, todo el proyecto se atrasa un día. Por eso a esas actividades se les da seguimiento prioritario.<br><br>Mira el diagrama. A dura 3 días, B 4, C 2 y D 2. D solo puede empezar cuando terminan B y C.<br><br>Camino A → B → D: 3 + 4 + 2 = 9 días. Camino A → C → D: 3 + 2 + 2 = 7 días. El más largo es A → B → D, así que esa es la ruta crítica.<br><br>C puede retrasarse hasta 2 días sin afectar la fecha final. Esa flexibilidad se llama holgura total. Las actividades de la ruta crítica tienen holgura cero.",
    "recursoHtml": "<img src=\"assets/visuales/gestion/ruta-critica-infografia.png\" alt=\"Infografía: Ruta crítica: qué actividades fijan la fecha final\" class=\"w-full rounded-xl border border-slate-200\">",
    "quiz": [
        {
            "pregunta": "¿Qué es la ruta crítica?",
            "opciones": [
                "La actividad más corta",
                "El conjunto de todas las actividades",
                "La secuencia más larga de actividades dependientes",
                "La actividad más cara"
            ],
            "respuestaCorrecta": 2,
            "retroalimentacionCorrecta": "Correcto: su duración es el tiempo mínimo del proyecto.",
            "retroalimentacionIncorrecta": "La ruta crítica es la secuencia más larga de actividades dependientes."
        },
        {
            "pregunta": "¿Cuál es la holgura total de una actividad que está en la ruta crítica?",
            "opciones": [
                "Un día",
                "Igual a su duración",
                "Cero",
                "Depende del presupuesto"
            ],
            "respuestaCorrecta": 2,
            "retroalimentacionCorrecta": "Correcto: no puede retrasarse sin mover la fecha final.",
            "retroalimentacionIncorrecta": "Las actividades de la ruta crítica no tienen margen: su holgura es cero."
        },
        {
            "pregunta": "Camino A → B → D: 3 + 4 + 2 días. Camino A → C → D: 3 + 2 + 2 días. ¿Cuánto dura el proyecto como mínimo?",
            "opciones": [
                "9 días",
                "7 días",
                "12 días",
                "16 días"
            ],
            "respuestaCorrecta": 0,
            "retroalimentacionCorrecta": "Correcto: la ruta crítica es el camino más largo, A → B → D, de 9 días.",
            "retroalimentacionIncorrecta": "El proyecto dura lo que el camino más largo: 3 + 4 + 2 = 9 días."
        },
        {
            "pregunta": "En ese mismo ejemplo, C tiene 2 días de holgura. Si C se retrasa 1 día, ¿qué pasa con el proyecto?",
            "opciones": [
                "No se retrasa",
                "Se retrasa 2 días",
                "Se retrasa 1 día",
                "Se cancela"
            ],
            "respuestaCorrecta": 0,
            "retroalimentacionCorrecta": "Correcto: un retraso menor que la holgura no mueve la fecha final.",
            "retroalimentacionIncorrecta": "Como C tiene 2 días de holgura, un retraso de 1 día no afecta la entrega."
        },
        {
            "pregunta": "La actividad B, que está en la ruta crítica, se retrasa 3 días. ¿Qué pasa?",
            "opciones": [
                "No pasa nada",
                "El proyecto termina 3 días tarde",
                "El proyecto termina antes",
                "El proyecto termina 1 día tarde"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: sin holgura, el retraso se traslada a la fecha final.",
            "retroalimentacionIncorrecta": "Como B no tiene holgura, los 3 días de retraso pasan al proyecto completo."
        }
    ],
    "referencias": [
        {
            "titulo": "Low, G. (2026, 9 de junio). <i>Método de la ruta crítica: Cálculos, ejemplos y pasos</i>. The Digital Project Manager.",
            "url": "https://thedigitalprojectmanager.com/es/sin-categorizar/metodo-ruta-critica/"
        },
        {
            "titulo": "Team Asana. (2026, 21 de julio). <i>Cómo utilizar el método de la ruta crítica en la gestión de proyectos</i>. Asana.",
            "url": "https://asana.com/es/resources/critical-path-method"
        }
    ],
    "imagenPortada": "assets/images/portadas/portada-ruta-critica.png",
    "mostrarPortadaCatalogo": true,
    "imagenAlt": "Diagrama de red de cuatro actividades con la ruta crítica resaltada en dorado",

    practicaUrl: "assets/visuales/gestion/ruta-critica.html",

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
