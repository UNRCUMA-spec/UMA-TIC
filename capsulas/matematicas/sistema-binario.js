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
    "explicacion": "Una computadora solo distingue dos estados, encendido y apagado, que se escriben como 1 y 0. Por eso toda la información que procesa, desde un número hasta una imagen, se representa con el sistema binario.<br><br>La cápsula explica que cada posición de un número binario vale una potencia de 2 y muestra dos formas de convertir: sumar los pesos de las posiciones con 1 para pasar de binario a decimal, y dividir entre 2 de forma sucesiva para pasar de decimal a binario.<br><br>Cierra con un ejercicio de arrastrar y soltar para relacionar valores decimales con su forma binaria. Sirve como base para entender memoria, direcciones de red y representación de datos.",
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
