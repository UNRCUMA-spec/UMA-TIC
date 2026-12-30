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
    "explicacion": "En la vida digital aparecen proporciones todo el tiempo: cuánto pesan varias fotos, cuánto tarda una descarga, cuánto cuesta un plan de datos. La regla de tres es un método para encontrar un valor desconocido <b>(X)</b> cuando se conocen otros tres datos que se relacionan de forma proporcional.<br><br>Se llama <b>directa</b> cuando, al aumentar una cantidad, la otra también aumenta en la misma proporción. Su fórmula es <b>X = (B × C) ÷ A</b>. Ejemplo: si 5 fotos pesan 20 MB, ¿cuánto pesan 12 fotos? X = (20 × 12) ÷ 5 = 240 ÷ 5 = <b>48 MB</b>.<br><br>Se llama <b>inversa</b> cuando, al aumentar una cantidad, la otra disminuye; por ejemplo, más velocidad significa menos tiempo de espera. Su fórmula es <b>X = (A × B) ÷ C</b>. Ejemplo: con 3 técnicos se configuran los equipos de un laboratorio en 8 horas; con 6 técnicos, X = (3 × 8) ÷ 6 = <b>4 horas</b>.<br><br>Para distinguirlas basta una pregunta: si más es más, es directa; si más es menos, es inversa. Primero se identifica el tipo de relación y después se aplica la fórmula que corresponde.<br><br>Aplicada a las TIC: un plan ofrece 2 GB por $100, así que 5 GB cuestan (100 × 5) ÷ 2 = $250. Una impresora hace 30 hojas en 5 minutos, así que en 20 minutos hace (30 × 20) ÷ 5 = 120 hojas. Y si a 10 Mbps un archivo tarda 60 s, a 20 Mbps tarda (10 × 60) ÷ 20 = 30 s (relación inversa).",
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
