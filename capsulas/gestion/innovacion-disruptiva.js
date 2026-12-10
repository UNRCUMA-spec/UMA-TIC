export default {

    "titulo": "Innovación disruptiva vs. incremental",
    "area": "Gestión, innovación y administración tecnológica",
    "duracion": "6 min",
    "nivel": "Inicial",
    "formato": "Infografía",
    "tags": [
        "Innovación",
        "Disruptiva",
        "Incremental",
        "Christensen",
        "Gestión"
    ],
    "explicacion": "Cuando se habla de innovación, casi todo se llama «disruptivo». Sin embargo, la teoría de Clayton Christensen distingue entre dos caminos muy distintos: la innovación sostenida, que mejora lo que ya existe para los clientes principales, y la disruptiva, que empieza en segmentos desatendidos con algo más simple y barato.<br><br>La cápsula explica cada una, ofrece una pregunta práctica para distinguirlas (dónde empieza la innovación) y la ilustra con Netflix, que desplazó a Blockbuster, y con Uber, que según Christensen no es disruptivo. También advierte que el término suele usarse de forma incorrecta.<br><br>El ejercicio final es de arrastrar y soltar: cuatro descripciones y seis fichas, dos de ellas distractores. Se vincula con la materia de Gestión e Innovación Tecnológica y ayuda a analizar con criterio las estrategias de empresas de tecnología.",
    "recursoHtml": "<img src=\"assets/visuales/gestion/innovacion-disruptiva-infografia.png\" alt=\"Infografía: Innovación disruptiva vs. incremental\" class=\"w-full rounded-xl border border-slate-200\">",
    "quiz": [
        {
            "pregunta": "¿Qué busca la innovación sostenida (incremental)?",
            "opciones": [
                "Bajar los precios a la mitad",
                "Mejorar lo existente para los clientes más rentables",
                "Crear un mercado nuevo desde cero",
                "Eliminar a todos los competidores"
            ],
            "respuestaCorrecta": 1,
            "retroalimentacionCorrecta": "Correcto: mejora productos actuales para los clientes principales.",
            "retroalimentacionIncorrecta": "La innovación sostenida mejora lo que ya existe para los clientes principales."
        },
        {
            "pregunta": "¿Cómo suele empezar una innovación disruptiva?",
            "opciones": [
                "Copiando al líder",
                "Atacando a los clientes más rentables",
                "Con el producto más caro del mercado",
                "Con una oferta simple y barata en un segmento desatendido"
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: empieza abajo y, con el tiempo, sube hacia el mercado principal.",
            "retroalimentacionIncorrecta": "La disrupción nace en segmentos desatendidos con algo más simple y barato."
        },
        {
            "pregunta": "¿Qué empresa, al pasar del DVD por correo al streaming, desplazó a Blockbuster?",
            "opciones": [
                "Amazon Prime",
                "Uber",
                "Airbnb",
                "Netflix"
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: Netflix es el ejemplo clásico de disrupción.",
            "retroalimentacionIncorrecta": "El caso que se usa como ejemplo de disrupción frente a Blockbuster es Netflix."
        },
        {
            "pregunta": "¿Por qué Christensen no considera disruptivo a Uber?",
            "opciones": [
                "Porque cobra más barato",
                "Porque no usa tecnología",
                "Porque es una empresa pequeña",
                "Porque entró directamente al mercado principal de taxis"
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: no empezó en el extremo bajo ni en un segmento desatendido.",
            "retroalimentacionIncorrecta": "Uber no empezó en un segmento desatendido: entró al mercado principal de los taxis."
        },
        {
            "pregunta": "¿Qué pregunta ayuda a distinguir entre innovación sostenida y disruptiva?",
            "opciones": [
                "¿Qué tan famosa es la marca?",
                "¿Cuántos empleados tiene?",
                "¿Cuánto dinero invirtió la empresa?",
                "¿Dónde empieza la innovación: en el mercado principal o en uno desatendido?"
            ],
            "respuestaCorrecta": 3,
            "retroalimentacionCorrecta": "Correcto: el punto de partida es la clave para distinguirlas.",
            "retroalimentacionIncorrecta": "La pregunta clave es dónde empieza la innovación."
        }
    ],
    "referencias": [
        {
            "titulo": "Christensen, C. M., Raynor, M. E. y McDonald, R. (2015). What is disruptive innovation? <i>Harvard Business Review, 93</i>(12), 44-53.",
            "url": "https://hbr.org/2015/12/what-is-disruptive-innovation"
        },
        {
            "titulo": "Hutt, R. (2016, 25 de junio). <i>What is disruptive innovation?</i> World Economic Forum.",
            "url": "https://www.weforum.org/stories/2016/06/what-is-disruptive-innovation/"
        }
    ],
    "imagenPortada": "assets/images/portadas/portada-innovacion-disruptiva.png",
    "mostrarPortadaCatalogo": true,
    "imagenAlt": "Gráfica con una línea de innovación sostenida y una disruptiva que sube hasta alcanzar el mercado principal",

    practicaUrl: "assets/visuales/gestion/innovacion-disruptiva.html",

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
