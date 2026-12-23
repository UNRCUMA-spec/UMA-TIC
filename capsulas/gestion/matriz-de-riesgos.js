export default {

    "titulo": "Matriz de riesgos: qué atender primero",
    "area": "Gestión, innovación y administración tecnológica",
    "duracion": "7 min",
    "nivel": "Intermedio",
    "formato": "Infografía",
    "tags": [
        "Riesgos",
        "Matriz de riesgos",
        "Probabilidad",
        "Impacto",
        "Gestión"
    ],
    "explicacion": "Todo proyecto enfrenta eventos inciertos que pueden afectar su costo, su calendario o su calidad. Como casi nunca se puede atender todo a la vez, hace falta una forma ordenada de decidir qué riesgos vigilar primero.<br><br>Un riesgo es un evento incierto que, si ocurre, afecta los objetivos de un proyecto. La matriz de riesgos es una herramienta visual para categorizarlos y evaluar qué tan graves son.<br><br>Es una cuadrícula con dos ejes: la probabilidad de que el riesgo ocurra y el impacto que tendría. El riesgo con probabilidad alta e impacto alto se considera crítico y es el primero que se atiende.<br><br>Una escala común va de 1 a 5 en cada eje, y la calificación del riesgo es el producto de ambos. Con esa escala el puntaje va de 1 a 25: de 1 a 6 es bajo, de 7 a 12 es medio y de 13 a 25 es alto. Ejemplo: una filtración de datos con impacto 4 y probabilidad 4 obtiene 16, es decir, riesgo alto.<br><br>Después se elige una respuesta. Mitigar reduce la probabilidad o el impacto. Transferir pasa el riesgo a un tercero, por ejemplo con un seguro. Aceptar consiste en vigilarlo sin actuar todavía, y suele aplicarse a riesgos de baja probabilidad y bajo impacto. Evitar cambia el plan para eliminar el riesgo.<br><br>La matriz no predice el futuro: ordena las prioridades y debe revisarse durante el proyecto.",
    "recursoHtml": "<img src=\"assets/visuales/gestion/matriz-de-riesgos-infografia.png\" alt=\"Infografía: Matriz de riesgos: qué atender primero\" class=\"w-full rounded-xl border border-slate-200\">",
    "quiz": [
        {
            "pregunta": "¿Qué dos ejes tiene una matriz de riesgos?",
            "opciones": [
                "Urgencia e importancia",
                "Probabilidad e impacto",
                "Costo y tiempo",
                "Alcance y calidad"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: se califica qué tan probable es el riesgo y qué tan grave sería.",
            "retroalimentacionIncorrecta": "La matriz de riesgos cruza la probabilidad con el impacto. Urgencia e importancia son los ejes de la matriz de Eisenhower."
        },
        {
            "pregunta": "Con una escala de 1 a 5 en cada eje, ¿qué puntaje tiene un riesgo con probabilidad 4 e impacto 4?",
            "opciones": [
                "16",
                "8",
                "9",
                "20"
            ],
            "respuestaCorrecta": 0,
            "retroalimentacionCorrecta": "Correcto: 4 × 4 = 16.",
            "retroalimentacionIncorrecta": "El puntaje se obtiene multiplicando probabilidad por impacto: 4 × 4 = 16."
        },
        {
            "pregunta": "Con las bandas de la guía de Asana, ¿qué nivel corresponde a un puntaje de 16?",
            "opciones": [
                "Medio (7 a 12)",
                "Alto (13 a 25)",
                "Bajo (1 a 6)",
                "No se puede clasificar"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: de 13 a 25 el riesgo se considera alto.",
            "retroalimentacionIncorrecta": "Las bandas son: bajo de 1 a 6, medio de 7 a 12 y alto de 13 a 25. El 16 está en la alta."
        },
        {
            "pregunta": "¿Qué respuesta suele aplicarse a un riesgo de baja probabilidad y bajo impacto?",
            "opciones": [
                "Cancelar el proyecto",
                "Transferirlo siempre",
                "Ignorarlo para siempre sin revisarlo",
                "Aceptarlo y monitorearlo"
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: se vigila sin actuar todavía.",
            "retroalimentacionIncorrecta": "Cuando probabilidad e impacto son bajos suele bastar con aceptar el riesgo y monitorearlo."
        },
        {
            "pregunta": "Si se cambia el plan para eliminar un riesgo por completo, ¿qué respuesta se aplicó?",
            "opciones": [
                "Transferirlo",
                "Aceptarlo",
                "Evitarlo",
                "Mitigarlo"
            ],
            "respuestaCorrecta": 2,
            "retroalimentacionCorrecta": "Correcto: evitar elimina la causa del riesgo cambiando el plan.",
            "retroalimentacionIncorrecta": "Mitigar reduce, transferir pasa a un tercero y aceptar solo vigila. Eliminarlo cambiando el plan es evitarlo."
        }
    ],
    "referencias": [
        {
            "titulo": "Atlassian. (s. f.). <i>What is a risk matrix and how to create one [definition + template]</i>.",
            "url": "https://www.atlassian.com/work-management/project-management/risk-matrix"
        },
        {
            "titulo": "Team Asana. (2026, 1 de marzo). <i>Risk matrix template: How to assess risk for project success (with examples)</i>. Asana.",
            "url": "https://asana.com/resources/risk-matrix-template"
        }
    ],
    "imagenPortada": "assets/images/portadas/portada-matriz-de-riesgos.png",
    "mostrarPortadaCatalogo": true,
    "imagenAlt": "Matriz de riesgos de tres por tres con zonas verde, amarilla y roja y dos riesgos ubicados",

    practicaUrl: "assets/visuales/gestion/matriz-de-riesgos.html",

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
