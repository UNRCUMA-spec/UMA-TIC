export default {

    "titulo": "La triple restricción: alcance, tiempo y costo",
    "area": "Gestión, innovación y administración tecnológica",
    "duracion": "7 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Administración de proyectos",
        "Alcance",
        "Tiempo",
        "Costo"
    ],
    "explicacion": "Todo proyecto trabaja con límites. Cuánto se va a entregar (alcance), en cuánto tiempo y con qué presupuesto (costo) son tres variables conectadas: si una cambia, casi siempre afecta al menos a otra. A esa relación se le llama triple restricción.<br><br>La cápsula explica cada restricción y por qué no se pueden mover de forma independiente. Por ejemplo, adelantar la fecha de entrega sin recortar alcance suele exigir más recursos y, por tanto, más costo. Incluye un simulador para ver qué pasa cuando el tiempo no alcanza.<br><br>Termina con un ejercicio de arrastrar y soltar. Corresponde a Administración de Proyectos y da el vocabulario para negociar cambios con clientes y equipos.",
    "recursoHtml": "<img src=\"assets/visuales/gestion/triplerestriccion.png\" alt=\"Infografía sobre la triple restricción de un proyecto\" class=\"w-full rounded-xl border border-slate-200\">",
    "quiz": [
        {
            "pregunta": "¿Cuáles son las tres restricciones de un proyecto?",
            "opciones": [
                "Equipo, herramientas y cliente",
                "Calidad, riesgo y comunicación",
                "Alcance, tiempo y costo",
                "Planeación, ejecución y cierre"
            ],
            "respuestaCorrecta": 2,
            "retroalimentacionCorrecta": "Correcto: alcance, tiempo y costo forman la triple restricción.",
            "retroalimentacionIncorrecta": "La triple restricción se compone de alcance, tiempo y costo."
        },
        {
            "pregunta": "El cliente pide adelantar la fecha de entrega sin quitar nada del alcance. ¿Qué suele ocurrir?",
            "opciones": [
                "El costo baja",
                "Se necesitan más recursos y aumenta el costo",
                "El alcance crece solo",
                "No cambia nada"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: acortar el tiempo sin reducir alcance suele exigir más recursos y costo.",
            "retroalimentacionIncorrecta": "Las restricciones están conectadas: acortar el tiempo con el mismo alcance suele aumentar el costo."
        },
        {
            "pregunta": "¿Qué describe el alcance de un proyecto?",
            "opciones": [
                "La fecha límite de entrega",
                "El trabajo y los entregables que se deben realizar",
                "El dinero disponible",
                "Las personas del equipo"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: el alcance define qué se entregará y qué trabajo implica.",
            "retroalimentacionIncorrecta": "El alcance es el trabajo y los entregables; la fecha es el tiempo y el dinero es el costo."
        },
        {
            "pregunta": "Se agregan funciones nuevas al proyecto sin cambiar el plazo ni el presupuesto. ¿Qué riesgo aparece?",
            "opciones": [
                "El proyecto termina antes",
                "Retraso o sobrecosto",
                "Baja el costo",
                "Ninguno, porque no se movió nada"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: ampliar el alcance sin ajustar tiempo ni costo suele causar retrasos o sobrecostos.",
            "retroalimentacionIncorrecta": "Aumentar el alcance sin ajustar las otras dos restricciones pone en riesgo el plazo y el presupuesto."
        },
        {
            "pregunta": "¿Por qué se dice que las tres restricciones están conectadas?",
            "opciones": [
                "Porque un cambio en una afecta al menos a otra",
                "Porque se fijan una vez y no cambian",
                "Porque siempre valen lo mismo",
                "Porque solo importa una de ellas"
            ],
            "respuestaCorrecta": 0,
            "retroalimentacionCorrecta": "Correcto: modificar una restricción casi siempre repercute en las demás.",
            "retroalimentacionIncorrecta": "Están conectadas porque cambiar una normalmente obliga a ajustar al menos otra."
        }
    ],
    "referencias": [
        {
            "titulo": "Farag, A. (2021). <i>1.4 Aspects of project management</i>. En <i>Essentials of project management</i>. eCampusOntario Pressbooks.",
            "url": "https://ecampusontario.pressbooks.pub/essentialsofprojectmanagement/chapter/1-4-aspects-of-project-management/"
        },
        {
            "titulo": "Moreno Monsalve, N. A., Sánchez Ayala, L. M. y Velosa García, J. D. (2018). <i>Introducción a la gerencia de proyectos: conceptos y aplicación</i>. Ediciones EAN.",
            "url": "https://campusvirtual.icap.ac.cr/pluginfile.php/217841/mod_resource/content/4/Introduccion-a-la-gerencia-de-proyectos-conceptos-y-aplicacion-ean.pdf"
        },
        {
            "titulo": "Quirós Espinoza, P. (2024). <i>Contenido temático Gerencia de Ejecución de Proyectos</i> [Material de curso, Maestría en Gerencia de Proyectos para el Desarrollo, VI Promoción]. Instituto Centroamericano de Administración Pública.",
            "url": "https://campusvirtual.icap.ac.cr/pluginfile.php/224939/mod_resource/content/1/Modulo%201%20complementando%20la%20Triple%20Restricci%C3%B3n.pdf"
        }
    ],
    "imagenPortada": "assets/images/portadas/portada-triple-restriccion.png",
    "mostrarPortadaCatalogo": true,
    "imagenAlt": "Triángulo con los tres límites de un proyecto: alcance, tiempo y costo",

    practicaUrl: "assets/visuales/gestion/triple-restriccion.html",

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
