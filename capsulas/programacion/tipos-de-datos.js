export default {

    "orden": 18,
    "titulo": "Variables y tipos de datos",
    "area": "Programación y desarrollo de software",
    "duracion": "7 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Python",
        "Variables",
        "Tipos de datos",
        "Programación"
    ],
    "explicacion": "Cada dato que usa un programa tiene un tipo, y ese tipo determina qué se puede hacer con él. No es lo mismo sumar dos números que unir dos textos. Una variable es un nombre que guarda un dato para poder usarlo después.<br><br>La cápsula presenta los cuatro tipos básicos en Python: texto (cadena), entero, decimal (flotante) y booleano (verdadero o falso), cada uno con ejemplos. Muestra cómo reconocer el tipo de un valor a partir de cómo se escribe.<br><br>Al final hay un ejercicio de arrastrar y soltar: se relaciona cada tipo con su ejemplo. Es un tema inicial para programación, útil antes de ver operaciones, condicionales o funciones.",
    "recursoHtml": "<img src=\"assets/visuales/programacion/tiposdedatos.png\" alt=\"Infografía sobre variables y tipos de datos\" class=\"w-full rounded-xl border border-slate-200\">",
    "quiz": [
        {
            "pregunta": "¿Qué tipo de dato es 3.14?",
            "opciones": [
                "Texto (str)",
                "Entero (int)",
                "Booleano (bool)",
                "Decimal (float)"
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: los números con punto decimal son de tipo float.",
            "retroalimentacionIncorrecta": "Si el número tiene parte decimal, el tipo es float; un entero no lleva punto."
        },
        {
            "pregunta": "¿Qué tipo de dato es \"Hola\"?",
            "opciones": [
                "Texto (str)",
                "Decimal (float)",
                "Booleano (bool)",
                "Entero (int)"
            ],
            "respuestaCorrecta": 0,
            "retroalimentacionCorrecta": "Correcto: lo que va entre comillas es texto (str).",
            "retroalimentacionIncorrecta": "Todo lo que va entre comillas es texto (str), aunque parezca otra cosa."
        },
        {
            "pregunta": "¿Cuál de estos valores es booleano?",
            "opciones": [
                "'verdadero'",
                "True",
                "\"True\"",
                "1.0"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: True, sin comillas, es un valor booleano.",
            "retroalimentacionIncorrecta": "Con comillas, \"True\" es texto. El booleano se escribe True o False, sin comillas."
        },
        {
            "pregunta": "¿Qué es una variable?",
            "opciones": [
                "Un error del programa",
                "Un tipo de dato numérico",
                "Un nombre que guarda un dato para usarlo después",
                "Una función que imprime datos"
            ],
            "respuestaCorrecta": 2,
            "retroalimentacionCorrecta": "Correcto: una variable es un nombre asociado a un dato guardado.",
            "retroalimentacionIncorrecta": "Una variable no es un tipo ni una función: es un nombre que guarda un dato."
        },
        {
            "pregunta": "¿Qué resultado da \"5\" + \"3\" en Python?",
            "opciones": [
                "8",
                "Da error",
                "\"8\"",
                "\"53\""
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: con textos, + los une (concatena): \"5\" + \"3\" da \"53\".",
            "retroalimentacionIncorrecta": "Como \"5\" y \"3\" son texto, + los une en lugar de sumarlos. Para sumar tendrían que ser números."
        }
    ],
    "referencias": [
        {
            "titulo": "Python Software Foundation. (s. f.). <i>3. An informal introduction to Python</i>. En <i>The Python tutorial</i> (Python 3.15.2 documentation).",
            "url": "https://docs.python.org/3/tutorial/introduction.html"
        },
        {
            "titulo": "van Rossum, G. (2002). <i>PEP 285 – Adding a bool type</i>. Python Software Foundation.",
            "url": "https://peps.python.org/pep-0285/"
        }
    ],
    "imagenPortada": "assets/images/portadas/portada-tipos-de-datos.png",
    "mostrarPortadaCatalogo": true,
    "imagenAlt": "Cuatro cajas con ejemplos de texto, entero, decimal y booleano",

    practicaUrl: "assets/visuales/programacion/tipos-de-datos.html",

    // Coloca el botón de la práctica interactiva justo después del ejercicio (sección 3).
    activar(contenedor) {
        const ejercicio = contenedor.querySelector('.practice-question')?.closest('.space-y-3, section');
        if (!ejercicio || contenedor.querySelector('[data-practica-interactiva]')) return;
        const enlace = document.createElement('a');
        enlace.href = this.practicaUrl;
        enlace.target = '_blank';
        enlace.rel = 'noopener';
        enlace.dataset.practicaInteractiva = '';
        enlace.className = 'mt-4 inline-block rounded-lg px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800';
        enlace.textContent = 'Abrir la práctica interactiva';
        ejercicio.insertAdjacentElement('afterend', enlace);
    }
};
