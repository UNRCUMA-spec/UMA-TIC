export default {

    "titulo": "Efectos de red: por qué una plataforma vale más con más usuarios",
    "area": "Gestión, innovación y administración tecnológica",
    "duracion": "6 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Efectos de red",
        "Plataformas",
        "Economía digital",
        "Mercados de dos lados",
        "Gestión"
    ],
    "explicacion": "Servicios como las redes sociales, los viajes compartidos o las plataformas de hospedaje tienen algo en común: valen más cuanta más gente los usa. A ese fenómeno se le llama efecto de red y explica por qué muchas empresas digitales buscan crecer rápido.<br><br>Esta cápsula define el efecto de red, distingue entre el efecto directo y el indirecto o de dos lados con ejemplos conocidos, y explica por qué las plataformas suelen cobrar poco al inicio y monetizar después. También señala el riesgo de que un lado crezca más que el otro.<br><br>Incluye un ejercicio para relacionar conceptos, cinco preguntas de repaso con retroalimentación y las referencias consultadas. Está pensada para estudiantes que inician en economía digital.",
    "recursoHtml": "<img src=\"assets/visuales/gestion/efectos-de-red-infografia.png\" alt=\"Infografía: Efectos de red: por qué una plataforma vale más con más usuarios\" class=\"w-full rounded-xl border border-slate-200\">",
    "quiz": [
        {
            "pregunta": "¿Qué es un efecto de red?",
            "opciones": [
                "Que un servicio solo funciona con internet",
                "Que un servicio baja de precio cada año",
                "Que un servicio tiene muchos competidores",
                "Que un servicio se vuelve más valioso cuantos más usuarios lo usan"
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: el valor crece con el número de usuarios.",
            "retroalimentacionIncorrecta": "El efecto de red no trata del precio ni de la conexión: es que el valor sube cuando más personas usan el servicio."
        },
        {
            "pregunta": "Airbnb atrae viajeros con más anfitriones y anfitriones con más viajeros. ¿Qué tipo de efecto es?",
            "opciones": [
                "No es un efecto de red",
                "Indirecto (de dos lados)",
                "Directo (de un lado)",
                "Negativo"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: el valor surge de la interacción entre dos grupos.",
            "retroalimentacionIncorrecta": "Como intervienen dos grupos que se necesitan entre sí, es un efecto indirecto o de dos lados."
        },
        {
            "pregunta": "En Instagram, cada persona nueva suma conexiones y contenido para el resto del mismo grupo. ¿Qué efecto es?",
            "opciones": [
                "Directo",
                "De costos fijos",
                "De dos lados",
                "Indirecto"
            ],
            "respuestaCorrecta": 0,
            "retroalimentacionCorrecta": "Correcto: el valor crece dentro de un solo grupo de usuarios.",
            "retroalimentacionIncorrecta": "Cuando el valor crece dentro de un único grupo, el efecto es directo."
        },
        {
            "pregunta": "¿Por qué muchas plataformas cobran poco o nada al empezar?",
            "opciones": [
                "Para crecer su base de usuarios y monetizar después",
                "Porque quieren perder dinero siempre",
                "Porque la ley lo exige",
                "Porque no tienen costos"
            ],
            "respuestaCorrecta": 0,
            "retroalimentacionCorrecta": "Correcto: primero construyen la red y luego cobran comisiones, anuncios o planes de pago.",
            "retroalimentacionIncorrecta": "Las plataformas suelen priorizar el crecimiento al inicio y monetizar cuando la red ya es grande."
        },
        {
            "pregunta": "Una plataforma de hospedaje tiene muchos buscadores y pocos alojamientos. ¿Qué riesgo aparece?",
            "opciones": [
                "Que se vuelva disruptiva",
                "Desequilibrio entre los dos lados, que provoca que los usuarios se vayan",
                "Que desaparezca el efecto de red automáticamente",
                "Que el servicio sea demasiado barato"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: si un lado crece más que el otro, la experiencia empeora y se pierden usuarios.",
            "retroalimentacionIncorrecta": "El riesgo es el desequilibrio: sin suficientes alojamientos, los buscadores abandonan la plataforma."
        }
    ],
    "referencias": [
        {
            "titulo": "Shopify Staff. (2023, 14 de noviembre). <i>Network effects: Definition, types, and examples</i>. Shopify.",
            "url": "https://www.shopify.com/blog/network-effects"
        },
        {
            "titulo": "Wharton Online. (s. f.). <i>What is the network effect?</i> University of Pennsylvania.",
            "url": "https://online.wharton.upenn.edu/blog/what-is-the-network-effect/"
        }
    ],
    "imagenPortada": "assets/images/portadas/portada-efectos-de-red.png",
    "mostrarPortadaCatalogo": true,
    "imagenAlt": "Esquema de una plataforma que conecta a conductores y pasajeros y se refuerza al crecer cada grupo",

    practicaUrl: "assets/visuales/gestion/efectos-de-red.html",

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
