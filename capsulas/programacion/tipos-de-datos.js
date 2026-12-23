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
    "explicacion": "Cada dato que usa un programa tiene un tipo, y ese tipo determina qué se puede hacer con él. No es lo mismo sumar dos números que unir dos textos. Es un tema inicial de programación, útil antes de ver operaciones, condicionales o funciones.<br><br>Una <b>variable</b> es como una caja con nombre: en ella se guarda un dato para utilizarlo después. En <code>edad = 20</code>, la variable se llama <code>edad</code> y guarda el número 20. En la memoria RAM, cada dato ocupa un espacio que tiene un nombre (la variable) y un valor.<br><br>En Python hay cuatro tipos básicos. El <b>texto (string)</b> son palabras, frases o caracteres escritos entre comillas. El <b>entero (integer)</b> es un número sin parte decimal. El <b>decimal (float)</b> es un número con parte decimal, como 3.14. El <b>booleano (boolean)</b> es un valor verdadero o falso (<code>True</code> o <code>False</code>).<br><br>El tipo de un valor se reconoce por cómo se escribe: <code>\"20\"</code> con comillas es texto, <code>20</code> es un entero y <code>20.0</code> es un decimal. Una variable tiene un nombre y almacena un valor; el tipo de dato describe qué clase de valor es.",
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
            enlace.className = 'mt-4 inline-block rounded-lg px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800';
            bloque.querySelector('div.rounded-2xl').appendChild(enlace);
        } else {
            // Vista anterior.
            bloque.innerHTML = `
                <h3 class="text-base font-bold text-vino-900 flex items-center">
                    <span class="bg-vino-800 text-white rounded-full w-6 h-6 inline-flex items-center justify-center text-xs mr-2">3</span>
                    Ejercicios
                </h3>
                <div class="pl-8 space-y-3"><p class="text-sm text-slate-700 leading-relaxed">${texto}</p></div>`;
            enlace.className = 'mt-2 ml-8 inline-block rounded-lg px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800';
            bloque.appendChild(enlace);
        }
    }
};
