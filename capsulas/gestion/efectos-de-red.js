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
    "explicacion": "Servicios como las redes sociales, los viajes compartidos o las plataformas de hospedaje tienen algo en común: valen más cuanta más gente los usa. A ese fenómeno se le llama efecto de red y explica por qué muchas empresas digitales buscan crecer rápido.<br><br>Un efecto de red ocurre cuando un producto o servicio se vuelve más valioso a medida que más personas lo usan. Una app de mensajes sirve poco si nadie de tus contactos la tiene, y mucho si todos la usan.<br><br>Por eso muchas empresas digitales buscan crecer rápido: cada usuario nuevo aumenta el valor para los demás y atrae a más usuarios.<br><br>El efecto directo (de un solo lado) ocurre dentro de un mismo grupo: en Instagram, cada persona nueva suma conexiones y contenido para el resto. El efecto indirecto (de dos lados) ocurre entre dos grupos que se necesitan: en Airbnb, más anfitriones atraen a más viajeros y más viajeros atraen a más anfitriones. Uber funciona igual con conductores y pasajeros.<br><br>Las plataformas suelen cobrar poco al principio para construir su base de usuarios y, cuando la red ya es grande, monetizan con comisiones, anuncios o planes de pago.<br><br>También hay riesgos: si un lado crece más que el otro (por ejemplo, muchos buscadores de alojamiento y pocos alojamientos), los usuarios se van. Un servicio lento o que falla por el crecimiento produce el mismo efecto.",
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
