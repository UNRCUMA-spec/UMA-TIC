export default {

    "titulo": "¿Cómo gana dinero una app? Modelos de ingresos digitales",
    "area": "Gestión, innovación y administración tecnológica",
    "duracion": "9 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Economía digital",
        "Modelos de ingresos",
        "Freemium",
        "Aplicaciones"
    ],
    "explicacion": "Una app puede ser gratuita para quien la descarga y aun así ser un negocio. La diferencia está en su <b>modelo de ingresos</b>, es decir, en la forma en que la empresa obtiene dinero con su producto o servicio. Gratis para el usuario no significa gratis para la empresa: cada modelo responde a la pregunta «¿quién paga y por qué?».<br><br>Hay cinco modelos frecuentes. En la <b>suscripción</b>, el usuario paga una cuota recurrente por seguir usando el servicio (Amazon Prime). En el <b>freemium</b> hay una versión gratuita básica y se cobra por las funciones premium (Dropbox, LinkedIn). En la <b>publicidad</b>, el contenido es gratis para el usuario y la empresa gana dinero de quienes pagan por anunciarse (Facebook). En la <b>comisión</b>, la plataforma conecta a compradores y vendedores y cobra una tarifa por cada transacción (Airbnb, Uber). En el <b>pago único</b>, el usuario paga una sola vez por un producto digital (iTunes Store).<br><br>En la práctica, muchas apps combinan varios modelos; para analizarlas se toma el modelo principal de cada ejemplo. En el modelo freemium casi todos los usuarios usan la versión gratis y solo una parte paga, así que el ingreso depende del número de usuarios, del porcentaje que paga y del precio de la versión premium.<br><br>Este tema se relaciona con Economía Digital y con Aplicaciones y su Impacto Comercial, y ayuda a analizar cómo se sostiene económicamente un producto digital.",
    "recursoHtml": "<img src=\"assets/visuales/gestion/modelosingresos.png\" alt=\"Infografía sobre los modelos de ingresos digitales\" class=\"w-full rounded-xl border border-slate-200\">",
    "quiz": [
        {
            "pregunta": "Una app cobra una cuota mensual por usar todo su contenido. ¿Qué modelo usa?",
            "opciones": [
                "Comisión",
                "Suscripción",
                "Pago único",
                "Publicidad"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: una cuota recurrente por acceso continuo es suscripción.",
            "retroalimentacionIncorrecta": "Una cuota que se repite cada periodo a cambio de acceso es el rasgo de la suscripción."
        },
        {
            "pregunta": "Una app es gratis, pero algunas funciones avanzadas son de pago. ¿Qué modelo es?",
            "opciones": [
                "Comisión",
                "Freemium",
                "Pago único",
                "Suscripción"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: la versión básica gratuita atrae usuarios y las funciones premium generan ingresos.",
            "retroalimentacionIncorrecta": "Gratis con funciones avanzadas de pago es freemium."
        },
        {
            "pregunta": "Una plataforma de transporte se queda con un porcentaje de cada viaje. ¿Qué modelo usa?",
            "opciones": [
                "Suscripción",
                "Freemium",
                "Pago único",
                "Comisión"
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: cobra una parte de cada transacción entre dos partes (Raisinghani, 2025).",
            "retroalimentacionIncorrecta": "Cuando la plataforma cobra un porcentaje de cada transacción, el modelo es comisión."
        },
        {
            "pregunta": "Una red social es gratuita para quien la usa, y las empresas pagan por mostrar anuncios. ¿Qué modelo es?",
            "opciones": [
                "Publicidad",
                "Freemium",
                "Suscripción",
                "Pago único"
            ],
            "respuestaCorrecta": 0,
            "retroalimentacionCorrecta": "Correcto: los ingresos vienen de los anunciantes, no de los usuarios.",
            "retroalimentacionIncorrecta": "Si quien paga es el anunciante y no el usuario, el modelo es publicidad."
        },
        {
            "pregunta": "Una persona paga una sola vez por descargar una app y la usa sin más cobros. ¿Qué modelo es?",
            "opciones": [
                "Comisión",
                "Suscripción",
                "Publicidad",
                "Pago único"
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: se cobra una sola vez al comprar el producto.",
            "retroalimentacionIncorrecta": "Una sola compra sin cobros recurrentes es pago único."
        }
    ],
    "referencias": [
        {
            "titulo": "Raisinghani, M. S. (2025). <i>Foundations of information systems</i>. OpenStax.",
            "url": "https://openstax.org/books/foundations-information-systems/pages/2-3-digital-business-models"
        },
        {
            "titulo": "Shopify en español. (2025, 3 de diciembre). <i>Modelos de ingresos: cómo elegir el mejor para tu negocio</i>. Shopify.",
            "url": "https://www.shopify.com/es/blog/modelos-de-ingresos"
        }
    ],
    "imagenPortada": "assets/images/portadas/portada-modelos-ingresos.png",
    "mostrarPortadaCatalogo": true,
    "imagenAlt": "Teléfono junto a cinco modelos de ingresos: suscripción, freemium, publicidad, comisión y pago único",

    practicaUrl: "assets/visuales/gestion/modelos-ingresos.html",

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
