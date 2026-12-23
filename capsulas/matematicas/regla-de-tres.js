export default {

    vista: "redisenada",
    "titulo": "Regla de tres en la vida digital",
    "area": "Matemáticas y ciencias básicas",
    "duracion": "8 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Regla de tres",
        "Proporcionalidad",
        "Matemáticas"
    ],
    "explicacion": "En la vida digital aparecen proporciones todo el tiempo: cuánto pesan varias fotos, cuánto tarda una descarga, cuánto cuesta un plan de datos. La regla de tres permite encontrar un valor desconocido cuando se conocen otros tres que están relacionados.<br><br>La cápsula distingue la regla de tres directa, donde si una cantidad aumenta la otra también, de la inversa, donde si una aumenta la otra disminuye. Incluye ejemplos con archivos, datos y tiempo, y una calculadora para probar casos propios.<br><br>Al final hay un ejercicio de arrastrar y soltar para relacionar cada resultado con su problema. Es una herramienta básica de Matemáticas para resolver cálculos cotidianos sin fórmulas complicadas.",
    "recursoHtml": "<img src=\"assets/visuales/matematicas/reglatres.png\" alt=\"Infografía sobre la regla de tres directa e inversa\" class=\"w-full rounded-xl border border-slate-200\">",
    "quiz": [
        {
            "pregunta": "Si 5 fotos pesan 20 MB, ¿cuánto pesarán 12 fotos del mismo tamaño?",
            "opciones": [
                "60 MB",
                "48 MB",
                "40 MB",
                "240 MB"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: 20 ÷ 5 = 4 MB por foto, y 4 × 12 = 48 MB.",
            "retroalimentacionIncorrecta": "Calcula cuánto pesa una foto (20 ÷ 5 = 4 MB) y multiplica por 12."
        },
        {
            "pregunta": "Si 3 GB de datos cuestan $90, ¿cuánto cuestan 5 GB al mismo precio?",
            "opciones": [
                "$150",
                "$120",
                "$180",
                "$450"
            ],
            "respuestaCorrecta": 0,
            "retroalimentacionCorrecta": "Correcto: cada GB cuesta $30, y 30 × 5 = $150.",
            "retroalimentacionIncorrecta": "Cada GB cuesta 90 ÷ 3 = $30; multiplica por 5 GB."
        },
        {
            "pregunta": "Si una cantidad aumenta y la otra disminuye en la misma proporción, ¿qué regla de tres se usa?",
            "opciones": [
                "Ninguna",
                "Directa",
                "Compuesta",
                "Inversa"
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: cuando una sube y la otra baja, la proporción es inversa.",
            "retroalimentacionIncorrecta": "Si ambas suben juntas es directa; si una sube y la otra baja, es inversa."
        },
        {
            "pregunta": "Una descarga tarda 10 minutos a 4 MB/s. ¿Cuánto tardaría a 8 MB/s?",
            "opciones": [
                "10 minutos",
                "5 minutos",
                "20 minutos",
                "2.5 minutos"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: al doblar la velocidad, el tiempo se reduce a la mitad (regla inversa).",
            "retroalimentacionIncorrecta": "Más velocidad significa menos tiempo (proporción inversa): si la velocidad se duplica, el tiempo baja a la mitad."
        },
        {
            "pregunta": "Cuatro impresoras terminan un trabajo en 6 horas. ¿Cuánto tardarían 8 impresoras?",
            "opciones": [
                "3 horas",
                "12 horas",
                "1.5 horas",
                "6 horas"
            ],
            "respuestaCorrecta": 0,
            "retroalimentacionCorrecta": "Correcto: al duplicar las impresoras, el tiempo se reduce a la mitad.",
            "retroalimentacionIncorrecta": "Con el doble de impresoras el trabajo tarda la mitad del tiempo (proporción inversa)."
        }
    ],
    "referencias": [
        {
            "titulo": "Builes Grisales, J. D. (s. f.). <i>La magia de la regla de tres</i>. Institución Universitaria Pascual Bravo.",
            "url": "https://prometeo.matem.unam.mx/recursos/VariosNiveles/iCartesiLibri/pdfs/La_Magia_de_la_Regla_de_Tres.pdf"
        },
        {
            "titulo": "Secretaría de Educación Pública. (s. f.). <i>¿Qué es la proporcionalidad directa?</i> [Ficha de 5.º de primaria, campo formativo Saberes y pensamiento científico].",
            "url": "https://educacionbasica.sep.gob.mx/wp-content/uploads/2024/07/Fichero_5%C2%B0_%C2%BFQue-es-la-proporcionalidad-directa_.pdf"
        }
    ],
    "imagenPortada": "assets/images/portadas/portada-regla-de-tres.png",
    "mostrarPortadaCatalogo": true,
    "imagenAlt": "Esquema de una proporción: 5 fotos son 20 MB, 12 fotos son x",

    practicaUrl: "assets/visuales/matematicas/regla-de-tres.html",

    // Coloca el botón de la práctica interactiva justo después del ejercicio (sección 3).
    activar(contenedor) {
        const ejercicio = contenedor.querySelector('.practice-question')?.closest('.space-y-3, section');
        if (!ejercicio || contenedor.querySelector('[data-practica-interactiva]')) return;
        const enlace = document.createElement('a');
        enlace.href = this.practicaUrl;
        enlace.target = '_blank';
        enlace.rel = 'noopener';
        enlace.dataset.practicaInteractiva = '';
        enlace.className = 'mt-4 inline-block rounded-lg px-4 py-2 text-sm font-semibold text-white bg-amber-700 hover:bg-amber-800';
        enlace.textContent = 'Abrir la práctica interactiva';
        ejercicio.insertAdjacentElement('afterend', enlace);
    }
};
