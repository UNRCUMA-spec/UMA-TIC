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
    "explicacion": "Toda persona que coordina un proyecto necesita saber cuáles actividades pueden esperar y cuáles no. La ruta crítica responde esa pregunta: es la secuencia más larga de actividades que dependen unas de otras, y su duración es el tiempo mínimo en que el proyecto puede terminar.<br><br>Esta cápsula explica el método con un ejemplo de cuatro actividades. Se calcula la duración de cada camino, se elige el más largo y se identifican las actividades con holgura, es decir, las que pueden retrasarse sin afectar la entrega. Las actividades de la ruta crítica no tienen holgura, por lo que cualquier atraso en ellas mueve la fecha final.<br><br>Después del contenido hay un ejercicio de arrastrar y soltar con cuatro descripciones y seis fichas, dos de ellas distractores. Está pensada para la materia de Administración de Proyectos y sirve como base para planear cronogramas y priorizar el trabajo del equipo.",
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
