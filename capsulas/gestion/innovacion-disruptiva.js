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
    "explicacion": "Cuando se habla de innovación, casi todo se llama «disruptivo». Sin embargo, la teoría de Clayton Christensen distingue entre dos caminos muy distintos: la innovación sostenida, que mejora lo que ya existe para los clientes principales, y la disruptiva, que empieza en segmentos desatendidos con algo más simple y barato.<br><br>La innovación sostenida (o incremental) mejora los productos actuales para satisfacer a los clientes más exigentes y rentables. Puede ser un cambio pequeño o uno grande; su objetivo es venderles más a quienes ya compran.<br><br>La innovación disruptiva ocurre cuando una empresa pequeña, con menos recursos, empieza atendiendo segmentos que el líder descuida, con una oferta más simple y barata. Con el tiempo mejora, sube en el mercado y termina atrayendo a los clientes principales.<br><br>Pregunta dónde empieza la innovación. Si parte del mercado principal y mejora lo existente, es sostenida. Si parte de un extremo bajo o de clientes desatendidos y luego sube, es disruptiva.<br><br>Ejemplo disruptivo: Netflix pasó del alquiler de DVD por correo al video en streaming y desplazó a Blockbuster. Ejemplo no disruptivo según Christensen: Uber, porque entró directamente al mercado principal de los taxis y su servicio no era inferior.<br><br>Ojo: no toda novedad tecnológica es disruptiva. El término se usa con frecuencia de forma incorrecta.",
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
