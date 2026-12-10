export default {

    "orden": 17,
    "titulo": "Condicionales (if / else)",
    "area": "Programación y desarrollo de software",
    "duracion": "8 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Python",
        "Condicionales",
        "Programación"
    ],
    "explicacion": "Un programa necesita tomar decisiones: mostrar un mensaje u otro, aprobar o rechazar un dato, elegir un camino según lo que escribe la persona. Los condicionales hacen eso posible: ejecutan un bloque de código solo cuando se cumple una condición y otro cuando no se cumple.<br><br>La cápsula presenta la sintaxis de if, elif y else en Python y los operadores de comparación, como == para comprobar igualdad. Se apoya en ejemplos cortos para ver qué bloque se ejecuta en cada caso.<br><br>Después del contenido hay un ejercicio de arrastrar y soltar para relacionar cada situación con su respuesta. Es un tema base para cualquier materia de programación, porque casi todos los programas toman decisiones.",
    "recursoHtml": "<img src=\"assets/visuales/programacion/condicionales.png\" alt=\"Infografía sobre condicionales if y else\" class=\"w-full rounded-xl border border-slate-200\">",
    "quiz": [
        {
            "pregunta": "¿Qué palabra clave de Python ejecuta un bloque de código solo si se cumple una condición?",
            "opciones": [
                "import",
                "def",
                "if",
                "for"
            ],
            "respuestaCorrecta": 2,
            "retroalimentacionCorrecta": "Correcto: if evalúa una condición y ejecuta su bloque solo si es verdadera.",
            "retroalimentacionIncorrecta": "No es esa. for repite, def define funciones e import trae módulos. La que evalúa una condición es if."
        },
        {
            "pregunta": "¿Qué operador compara si dos valores son iguales?",
            "opciones": [
                "!=",
                "=",
                "=>",
                "=="
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: == compara; un solo = asigna un valor a una variable.",
            "retroalimentacionIncorrecta": "Recuerda: = asigna un valor y == compara si son iguales. != comprueba que sean distintos."
        },
        {
            "pregunta": "¿Cuándo se ejecuta el bloque de else?",
            "opciones": [
                "Solo cuando la condición del if es verdadera",
                "Cuando no se cumple la condición del if (ni la de ningún elif)",
                "Siempre, antes del if",
                "Nunca, es opcional y se ignora"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: else es la alternativa cuando ninguna condición anterior se cumple.",
            "retroalimentacionIncorrecta": "else se ejecuta cuando las condiciones anteriores resultan falsas, no cuando son verdaderas."
        },
        {
            "pregunta": "¿Qué imprime este código?  x = 7  ·  if x > 10: print('A')  ·  else: print('B')",
            "opciones": [
                "A",
                "A y B",
                "Nada, da error",
                "B"
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: 7 no es mayor que 10, así que se ejecuta else y se imprime B.",
            "retroalimentacionIncorrecta": "Revisa la condición: 7 > 10 es falso, por eso se ejecuta el bloque else y se imprime B."
        },
        {
            "pregunta": "¿Qué palabra se usa para agregar otra condición después de un if?",
            "opciones": [
                "elseif",
                "then",
                "elif",
                "otherwise"
            ],
            "respuestaCorrecta": 2,
            "retroalimentacionCorrecta": "Correcto: en Python se escribe elif, la abreviatura de else if.",
            "retroalimentacionIncorrecta": "En Python no existen elseif, otherwise ni then. La palabra correcta es elif."
        }
    ],
    "referencias": [
        {
            "titulo": "González Villa, J. y Lázaro Urrutia, D. (s. f.). <i>Tema 3. Ramificación e iteración</i> [Material de clase, asignatura Programación G1962]. OCW Universidad de Cantabria.",
            "url": "https://ocw.unican.es/pluginfile.php/3551/course/section/3178/3_RamificacionIteracion.pdf"
        },
        {
            "titulo": "Python Software Foundation. (s. f.). <i>4. More control flow tools</i>. En <i>The Python tutorial</i> (Python 3.15.2 documentation).",
            "url": "https://docs.python.org/3/tutorial/controlflow.html"
        }
    ],
    "imagenPortada": "assets/images/portadas/portada-condicionales.png",
    "mostrarPortadaCatalogo": true,
    "imagenAlt": "Diagrama de una decisión: si se cumple la condición se ejecuta if; si no, else",

    practicaUrl: "assets/visuales/programacion/condicionales.html",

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
