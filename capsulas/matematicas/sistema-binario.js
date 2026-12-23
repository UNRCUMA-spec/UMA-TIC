export default {

    "titulo": "Sistema binario",
    "area": "Matemáticas y ciencias básicas",
    "duracion": "8 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Binario",
        "Bits",
        "Matemáticas",
        "Computación"
    ],
    "explicacion": "Una computadora solo distingue dos estados, encendido y apagado, que se escriben como 1 y 0. Por eso todo lo que procesa (texto, imágenes, sonido y programas) se guarda como combinaciones de esos dos valores, es decir, con el sistema binario. Es la base para entender memoria, direcciones de red y representación de datos.<br><br>Cada dígito binario es un <b>bit</b>, la unidad mínima de información. Un <b>byte</b> son 8 bits y permite 256 combinaciones, del 0 al 255 (2<sup>8</sup> = 256).<br><br>El sistema decimal usa diez dígitos y cada posición vale una potencia de 10. El binario usa solo dos dígitos y cada posición vale una potencia de 2: de derecha a izquierda, cada una vale el doble de la anterior (1, 2, 4, 8, 16…). Por ejemplo, 13 se escribe 1101 porque 8 + 4 + 0 + 1 = 13.<br><br><b>De binario a decimal:</b> se suma el valor de las posiciones que tienen 1; las que tienen 0 no aportan nada. Así, 1101 = 1×8 + 1×4 + 0×2 + 1×1 = 13. Los ceros a la izquierda no cambian el valor: 1101 y 00001101 son el mismo número.<br><br><b>De decimal a binario:</b> se divide el número entre 2, se anota el residuo y se repite con el cociente hasta llegar a 0. Los residuos, leídos de abajo hacia arriba, forman el número binario. Con 13: 13 ÷ 2 = 6 (residuo 1); 6 ÷ 2 = 3 (residuo 0); 3 ÷ 2 = 1 (residuo 1); 1 ÷ 2 = 0 (residuo 1). De abajo hacia arriba: 1101.",
    "recursoHtml": "<img src=\"assets/visuales/matematicas/sistemabinario.png\" alt=\"Infografía sobre el sistema binario\" class=\"w-full rounded-xl border border-slate-200\">",
    "quiz": [
        {
            "pregunta": "¿Qué dígitos usa el sistema binario?",
            "opciones": [
                "0, 1 y 2",
                "0 al 9",
                "1 y 2",
                "0 y 1"
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: binario significa dos dígitos, 0 y 1.",
            "retroalimentacionIncorrecta": "Binario usa solo dos dígitos: 0 y 1."
        },
        {
            "pregunta": "¿Qué número decimal representa 101 en binario?",
            "opciones": [
                "6",
                "101",
                "3",
                "5"
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: 1×4 + 0×2 + 1×1 = 5.",
            "retroalimentacionIncorrecta": "Suma los pesos de las posiciones con 1: 4 + 1 = 5."
        },
        {
            "pregunta": "¿Cómo se escribe 6 en binario?",
            "opciones": [
                "111",
                "101",
                "110",
                "011"
            ],
            "respuestaCorrecta": 2,
            "retroalimentacionCorrecta": "Correcto: 6 = 4 + 2, así que se escribe 110.",
            "retroalimentacionIncorrecta": "Divide 6 entre 2 varias veces o suma pesos: 4 + 2 = 6, por lo que es 110."
        },
        {
            "pregunta": "¿Cuánto vale el bit de la posición más a la derecha?",
            "opciones": [
                "8",
                "1",
                "0",
                "2"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: la primera posición vale 2 elevado a 0, es decir, 1.",
            "retroalimentacionIncorrecta": "La posición más a la derecha vale 2⁰ = 1; cada posición siguiente duplica el valor."
        },
        {
            "pregunta": "¿Cuántos valores distintos se pueden representar con 3 bits?",
            "opciones": [
                "8",
                "6",
                "3",
                "9"
            ],
            "respuestaCorrecta": 0,
            "retroalimentacionCorrecta": "Correcto: con 3 bits hay 2×2×2 = 8 combinaciones (del 0 al 7).",
            "retroalimentacionIncorrecta": "Con n bits hay 2 elevado a n combinaciones. Con 3 bits: 2³ = 8."
        }
    ],
    "referencias": [
        {
            "titulo": "Andrade Hernández, E. (2011). <i>Sistemas de numeración</i> [Material de clase]. Universidad Autónoma del Estado de Hidalgo.",
            "url": "https://www.uaeh.edu.mx/docencia/P_Presentaciones/huejutla/sistemas/teoria_comuni/sistemas.pdf"
        },
        {
            "titulo": "Universidad Politécnica de Madrid. (s. f.). <i>Codificación: binario y decimal: conversión</i>.",
            "url": "https://cooperativo.liti.digym.upm.es/wp-content/uploads/2023/12/Binario-y-decimal_conversion.pdf"
        }
    ],
    "imagenPortada": "assets/images/portadas/portada-sistema-binario.png",
    "mostrarPortadaCatalogo": true,
    "imagenAlt": "Ocho bits con el valor de cada posición como potencia de 2",

    practicaUrl: "assets/visuales/matematicas/sistema-binario.html",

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
            enlace.className = 'mt-4 inline-block rounded-lg px-4 py-2 text-sm font-semibold text-white bg-amber-700 hover:bg-amber-800';
            bloque.querySelector('div.rounded-2xl').appendChild(enlace);
        } else {
            // Vista anterior.
            bloque.innerHTML = `
                <h3 class="text-base font-bold text-vino-900 flex items-center">
                    <span class="bg-vino-800 text-white rounded-full w-6 h-6 inline-flex items-center justify-center text-xs mr-2">3</span>
                    Ejercicios
                </h3>
                <div class="pl-8 space-y-3"><p class="text-sm text-slate-700 leading-relaxed">${texto}</p></div>`;
            enlace.className = 'mt-2 ml-8 inline-block rounded-lg px-4 py-2 text-sm font-semibold text-white bg-amber-700 hover:bg-amber-800';
            bloque.appendChild(enlace);
        }
    }
};
