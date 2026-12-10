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
    "explicacion": "Una app puede ser gratuita para quien la descarga y aun así ser un negocio. La diferencia está en su modelo de ingresos, es decir, en la forma en que la empresa obtiene dinero con su producto o servicio.<br><br>La cápsula describe cinco modelos: suscripción, freemium, publicidad, comisión y pago único. Cada uno se explica con ejemplos de apps conocidas. Incluye un cálculo de ingresos con un modelo freemium y una actividad para clasificar apps reales.<br><br>Cierra con un ejercicio de arrastrar y soltar. Se relaciona con Economía Digital y con Aplicaciones y su Impacto Comercial, y ayuda a analizar cómo se sostiene económicamente un producto digital.",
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
