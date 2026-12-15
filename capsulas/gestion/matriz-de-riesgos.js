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
    "explicacion": "Todo proyecto enfrenta eventos inciertos que pueden afectar su costo, su calendario o su calidad. Como casi nunca se puede atender todo a la vez, hace falta una forma ordenada de decidir qué riesgos vigilar primero.<br><br>La matriz de riesgos resuelve esa necesidad. En esta cápsula se explica qué es, cómo se califica cada riesgo multiplicando su probabilidad por su impacto, cómo se interpretan las zonas de color y cuáles son las cuatro respuestas más comunes: evitar, mitigar, transferir y aceptar.<br><br>Incluye un ejercicio para relacionar conceptos, cinco preguntas de repaso con retroalimentación y las referencias consultadas. Está dirigida a estudiantes que ya conocen lo básico de administración de proyectos.",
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
