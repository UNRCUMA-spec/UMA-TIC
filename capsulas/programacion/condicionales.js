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
    "explicacion": "Un programa necesita tomar decisiones: mostrar un mensaje u otro, aprobar o rechazar un dato, elegir un camino según lo que escribe la persona. Los condicionales hacen eso posible: ejecutan un bloque de código solo cuando se cumple una condición y otro cuando no se cumple. Casi todos los programas toman decisiones, por eso es un tema base de cualquier materia de programación.<br><br>Cuando una aplicación te pide la contraseña, revisa si es correcta; si lo es, te deja entrar y, si no, te muestra un error. Esa decisión se programa con un <b>condicional</b>. En Python se escribe con tres palabras: <b>if</b> («si») ejecuta su bloque cuando la condición se cumple; <b>elif</b> («si no, pero si…») prueba otra condición, es opcional y puede repetirse; y <b>else</b> («si no») se ejecuta cuando ninguna condición anterior se cumplió.<br><br>La condición es una expresión cuyo resultado es <b>True</b> (verdadero) o <b>False</b> (falso), el tipo de dato booleano. Después de <code>if</code>, <code>elif</code> y <code>else</code> se escriben dos puntos (<code>:</code>) y el bloque va sangrado, es decir, con sangría.<br><br>Para armar una condición se comparan valores con operadores: <code>==</code> (igual a), <code>!=</code> (distinto de), <code>&gt;</code> (mayor que), <code>&lt;</code> (menor que), <code>&gt;=</code> (mayor o igual que) y <code>&lt;=</code> (menor o igual que). Cada comparación da True o False; por ejemplo, <code>5 == 5</code> es True y <code>4 &gt; 7</code> es False. Ojo: un solo signo <code>=</code> guarda un valor en una variable (<code>edad = 18</code>); dos signos <code>==</code> comparan.<br><br>Con <code>elif</code> el programa puede elegir entre varias opciones: Python revisa las condiciones en orden y ejecuta solo la primera que se cumple. Por ejemplo, con <code>calificacion = 7</code> evalúa <code>calificacion &gt;= 9</code> (False), luego <code>calificacion &gt;= 6</code> (True) e imprime «Aprobado» sin llegar al <code>else</code>.<br><br>En resumen, el programa evalúa la condición; si es True ejecuta el <code>if</code>, si no prueba cada <code>elif</code> y, al final, el <code>else</code>.",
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
