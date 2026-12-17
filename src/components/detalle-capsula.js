import { obtenerCapsula } from '../services/catalogo.js';
import { CLASES_DETALLE_CAPSULA } from '../core/config.js';
import { navegarA } from '../core/navegacion.js';
import { renderRetoPractico, activarRetoPractico } from './reto-practico.js';
import { activarRetroalimentacionPreguntas } from './preguntas.js';
import { prepararImagenesCapsula, activarImagenesAmpliables } from './imagenes.js';

export function verDetalleCapsula(id, opcionesNavegacion = {}) {
    const cap = obtenerCapsula(id);
    if(!cap) return false;
    if(cap.urlAbrir) {
        window.location.href = cap.urlAbrir;
        return true;
    }

    const preguntasEjercicio = cap.quiz?.length ? cap.quiz : [{
        pregunta: cap.ejercicioPregunta,
        opciones: cap.opciones,
        respuestaCorrecta: cap.respuestaCorrecta
    }];
    const disenoCapsula = cap.vista === 'redisenada'
        ? CLASES_DETALLE_CAPSULA.redisenada
        : CLASES_DETALLE_CAPSULA.anterior;
    const seccionDetalle = document.getElementById('sec-capsula');
    const contenedor = document.getElementById('detalleCapsulaContenido');
    seccionDetalle.className = disenoCapsula.seccion;
    seccionDetalle.querySelector('button').className = disenoCapsula.boton;
    contenedor.className = disenoCapsula.contenido;

    if (cap.vista === 'redisenada') {
        contenedor.innerHTML = `
        <div class="capsule-shell overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
            <header class="capsule-hero relative isolate overflow-hidden bg-gradient-to-br from-vino-950 via-slate-950 to-indigo-950 text-white">
                <div class="capsule-hero-glow capsule-hero-glow--one" aria-hidden="true"></div>
                <div class="capsule-hero-glow capsule-hero-glow--two" aria-hidden="true"></div>
                <div class="relative z-10 px-6 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
                    <div class="mb-5 flex flex-wrap items-center gap-2">
                        <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-indigo-100 backdrop-blur">
                            <i class="fas fa-layer-group text-amber-300" aria-hidden="true"></i>
                            ${cap.area}
                        </span>
                        <span class="rounded-full bg-amber-300/15 px-3 py-1.5 text-xs font-semibold text-amber-100">${cap.formato}</span>
                    </div>
                    <h1 class="max-w-4xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">${cap.titulo}</h1>
                    <p class="mt-4 max-w-2xl text-sm leading-relaxed text-indigo-100 sm:text-base">
                        Una experiencia de microaprendizaje para comprender conceptos, explorar recursos y poner lo aprendido en práctica.
                    </p>
                    <div class="mt-7 flex flex-wrap gap-3">
                        <div class="capsule-meta-chip">
                            <i class="fas fa-clock text-amber-300" aria-hidden="true"></i>
                            <span><span class="block text-[10px] uppercase tracking-wider text-indigo-200">Duración</span><strong>${cap.duracion}</strong></span>
                        </div>
                        <div class="capsule-meta-chip">
                            <i class="fas fa-signal text-emerald-300" aria-hidden="true"></i>
                            <span><span class="block text-[10px] uppercase tracking-wider text-indigo-200">Nivel</span><strong>${cap.nivel}</strong></span>
                        </div>
                    </div>
                </div>
            </header>

            <div class="capsule-learning-layout grid grid-cols-[minmax(0,1fr)] gap-8 p-4 sm:p-7 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-10 lg:p-10">
                <aside class="capsule-sidebar order-first min-w-0 space-y-4 lg:sticky lg:top-28 lg:order-last lg:self-start">
                    <nav aria-label="Contenido de la cápsula" class="rounded-2xl border border-slate-200 bg-slate-950 p-4 text-white shadow-lg shadow-slate-900/10">
                        <p class="mb-3 px-2 text-[11px] font-bold uppercase tracking-[0.18em] text-indigo-300">Ruta de aprendizaje</p>
                        <div class="flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-1 lg:overflow-visible">
                            <a href="#capsula-conceptos" class="capsule-route-link"><span>01</span> Conceptos</a>
                            <a href="#capsula-recursos" class="capsule-route-link"><span>02</span> Recursos</a>
                            <a href="#capsula-preguntas" class="capsule-route-link"><span>03</span> Preguntas</a>
                            ${cap.retoPractico ? '<a href="#capsula-reto" class="capsule-route-link"><span>04</span> Laboratorio</a>' : ''}
                            ${cap.referencias?.length ? '<a href="#capsula-referencias" class="capsule-route-link"><span>05</span> Referencias</a>' : ''}
                        </div>
                    </nav>
                    <div class="rounded-2xl border border-indigo-100 bg-indigo-50 p-4">
                        <p class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-900">
                            <i class="fas fa-lightbulb text-amber-500" aria-hidden="true"></i> Consejo de estudio
                        </p>
                        <p class="mt-2 text-xs leading-relaxed text-slate-600">Avanza por etapas: comprende la idea, revisa el recurso y después comprueba lo aprendido con las preguntas y el reto.</p>
                    </div>
                    ${cap.tags?.length ? `
                        <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                            <p class="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">Temas clave</p>
                            <div class="flex flex-wrap gap-2">
                                ${cap.tags.map(tag => `<span class="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">${tag}</span>`).join('')}
                            </div>
                        </div>
                    ` : ''}
                </aside>

                <div class="order-last min-w-0 space-y-9 lg:order-first">
                    <section id="capsula-conceptos" class="capsule-section">
                        <div class="capsule-section-heading">
                            <span class="capsule-section-number">01</span>
                            <div>
                                <p class="text-xs font-bold uppercase tracking-[0.16em] text-vino-700">Aprende lo esencial</p>
                                <h2 class="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">Explicación breve</h2>
                            </div>
                        </div>
                        <div class="capsule-explanation rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-7 text-slate-700 shadow-sm sm:p-7">${cap.explicacion}</div>
                        ${cap.ejemploResuelto ? `
                            <div class="capsule-worked-example mt-5 rounded-2xl border border-sky-200 bg-sky-50 p-5 sm:p-6">
                                <div class="mb-4 flex items-center gap-3">
                                    <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-700 text-white"><i class="fas fa-list-check" aria-hidden="true"></i></span>
                                    <div>
                                        <p class="text-[11px] font-bold uppercase tracking-wider text-sky-800">Ejemplo resuelto</p>
                                        <h3 class="text-base font-bold text-slate-900">${cap.ejemploResuelto.titulo}</h3>
                                    </div>
                                </div>
                                <ol class="space-y-3">
                                    ${cap.ejemploResuelto.pasos.map((paso, idx) => `
                                        <li class="flex gap-3 text-sm leading-relaxed text-slate-700">
                                            <span class="capsule-example-step-number">${idx + 1}</span>
                                            <span>${paso}</span>
                                        </li>
                                    `).join('')}
                                </ol>
                                ${cap.ejemploResuelto.codigo ? `<pre class="capsule-example-code mt-4 overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs leading-relaxed text-emerald-200"><code>${cap.ejemploResuelto.codigo}</code></pre>` : ''}
                                <p class="mt-4 border-t border-sky-200 pt-3 text-sm leading-relaxed text-slate-700"><strong class="text-sky-900">Resultado:</strong> ${cap.ejemploResuelto.resultado}</p>
                            </div>
                        ` : ''}
                    </section>

                    <section id="capsula-recursos" class="capsule-section">
                        <div class="capsule-section-heading">
                            <span class="capsule-section-number">02</span>
                            <div>
                                <p class="text-xs font-bold uppercase tracking-[0.16em] text-vino-700">Mira y explora</p>
                                <h2 class="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">Recurso multimedia</h2>
                            </div>
                        </div>
                        <div class="capsule-resource rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-sm sm:p-5">
                            <figure>
                                ${cap.recursoHtml}
                                ${cap.descripcionRecurso ? `<figcaption class="capsule-resource-caption">${cap.descripcionRecurso}</figcaption>` : ''}
                            </figure>
                        </div>
                        ${cap.videoId ? `
                            <div class="capsule-video mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                                <div class="flex items-center gap-3 border-b border-slate-100 px-4 py-3 sm:px-5">
                                    <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-rose-700"><i class="fas fa-play" aria-hidden="true"></i></span>
                                    <div class="min-w-0">
                                        <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Video complementario</p>
                                        <h3 class="truncate text-sm font-semibold text-slate-800">${cap.videoTitulo}</h3>
                                    </div>
                                </div>
                                <div class="p-3 sm:p-5">
                                    <button
                                        type="button"
                                        class="video-preview group relative block w-full max-w-3xl cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-slate-900 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                                        style="aspect-ratio: 16 / 9;"
                                        data-video-id="${cap.videoId}"
                                        data-video-title="${cap.videoTitulo}"
                                        aria-label="Reproducir video: ${cap.videoTitulo}">
                                        <img
                                            class="video-thumbnail absolute inset-0 h-full w-full object-cover"
                                            src="https://i.ytimg.com/vi/${cap.videoId}/hqdefault.jpg"
                                            alt=""
                                            loading="eager">
                                        <span class="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/30">
                                            <span class="flex h-14 w-20 items-center justify-center rounded-xl bg-red-600 shadow-lg transition-transform group-hover:scale-110">
                                                <svg aria-hidden="true" viewBox="0 0 24 24" class="h-8 w-8 fill-white">
                                                    <path d="M8 5v14l11-7z"></path>
                                                </svg>
                                            </span>
                                        </span>
                                    </button>
                                    <a href="https://www.youtube.com/watch?v=${cap.videoId}" target="_blank" rel="noopener noreferrer" class="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-blue-700 hover:text-blue-900">
                                        <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                                        Si el video no se reproduce, ábrelo en YouTube
                                    </a>
                                </div>
                            </div>
                        ` : ''}
                    </section>

                    <section id="capsula-preguntas" class="capsule-section">
                        <div class="capsule-section-heading">
                            <span class="capsule-section-number">03</span>
                            <div>
                                <p class="text-xs font-bold uppercase tracking-[0.16em] text-vino-700">Comprueba lo aprendido</p>
                                <h2 class="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">Preguntas de repaso</h2>
                            </div>
                        </div>
                        <div class="space-y-4">
                            ${preguntasEjercicio.map((pregunta, preguntaIdx) => `
                                <div class="practice-question rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-200 hover:shadow-md sm:p-5">
                                    ${preguntasEjercicio.length > 1 ? `<p class="mb-2 inline-flex rounded-full bg-indigo-100 px-2.5 py-1 text-[11px] font-bold text-indigo-800">Pregunta ${preguntaIdx + 1}</p>` : ''}
                                    <p class="mb-4 text-sm font-bold leading-relaxed text-slate-800">${pregunta.pregunta}</p>
                                    <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                        ${pregunta.opciones.map((opcion, idx) => `
                                        <button type="button" data-question-index="${preguntaIdx}" data-option-index="${idx}" aria-describedby="capsule-feedback-${preguntaIdx}" class="practice-answer-option rounded-xl border border-slate-200 bg-slate-50 p-3 text-left text-xs leading-relaxed text-slate-700 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">
                                                ${opcion}
                                            </button>
                                        `).join('')}
                                    </div>
                                    <div id="capsule-feedback-${preguntaIdx}" class="practice-answer-feedback mt-3 rounded-lg px-3 py-2 text-sm leading-relaxed" role="status" aria-live="polite" hidden></div>
                                </div>
                            `).join('')}
                        </div>
                    </section>

                    ${cap.retoPractico ? `<div id="capsula-reto" class="capsule-section">${renderRetoPractico(cap.retoPractico)}</div>` : ''}
                    ${cap.actividadInteractiva ? `
                        <details class="capsule-solution rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                            <summary class="cursor-pointer text-sm font-bold text-emerald-950">
                                <i class="fas fa-circle-check mr-2 text-emerald-700" aria-hidden="true"></i>
                                Ver una posible solución
                            </summary>
                            <p class="mt-3 border-t border-emerald-200 pt-3 text-sm leading-relaxed text-slate-700">${cap.actividadInteractiva.solucion}</p>
                        </details>
                    ` : ''}

                    ${cap.referencias?.length ? `
                        <section id="capsula-referencias" class="capsule-section">
                            <div class="capsule-section-heading">
                                <span class="capsule-section-number"><i class="fas fa-book-open" aria-hidden="true"></i></span>
                                <div>
                                    <p class="text-xs font-bold uppercase tracking-[0.16em] text-vino-700">Para seguir aprendiendo</p>
                                    <h2 class="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">Referencias</h2>
                                </div>
                            </div>
                            <ul class="space-y-2">
                                ${cap.referencias.map(referencia => `
                                    <li>
                                        <a href="${referencia.url}" target="_blank" rel="noopener noreferrer" class="group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50">
                                            <span>${referencia.titulo}</span>
                                            <i class="fas fa-arrow-up-right-from-square shrink-0 text-xs text-indigo-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true"></i>
                                        </a>
                                    </li>
                                `).join('')}
                            </ul>
                        </section>
                    ` : ''}

                    ${cap.ideasClave?.length || cap.retoAplicacion ? `
                        <section class="capsule-section capsule-takeaways rounded-2xl border border-violet-200 bg-violet-50 p-5 sm:p-6">
                            <div class="mb-4 flex items-center gap-3">
                                <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-700 text-white"><i class="fas fa-lightbulb" aria-hidden="true"></i></span>
                                <div>
                                    <p class="text-[11px] font-bold uppercase tracking-wider text-violet-800">Cierre de repaso</p>
                                    <h2 class="text-lg font-bold text-slate-900">Ideas clave</h2>
                                </div>
                            </div>
                            ${cap.ideasClave?.length ? `
                                <ul class="space-y-2">
                                    ${cap.ideasClave.map(idea => `<li class="flex gap-2 text-sm leading-relaxed text-slate-700"><i class="fas fa-check mt-1 text-violet-700" aria-hidden="true"></i><span>${idea}</span></li>`).join('')}
                                </ul>
                            ` : ''}
                            ${cap.retoAplicacion ? `
                                <div class="mt-5 rounded-xl border border-violet-200 bg-white p-4">
                                    <p class="text-sm font-bold text-violet-950">Ponlo en práctica</p>
                                    <p class="mt-2 text-sm leading-relaxed text-slate-700">${cap.retoAplicacion.pregunta}</p>
                                    <details class="mt-3 border-t border-slate-100 pt-3">
                                        <summary class="cursor-pointer text-xs font-semibold text-violet-800">Ver una posible respuesta</summary>
                                        <p class="mt-2 text-sm leading-relaxed text-slate-600">${cap.retoAplicacion.respuesta}</p>
                                    </details>
                                </div>
                            ` : ''}
                        </section>
                    ` : ''}
                </div>
            </div>
        </div>
        `;
    } else {
        contenedor.innerHTML = renderDetalleCapsulaAnterior(cap, preguntasEjercicio);
    }
    activarRetroalimentacionPreguntas(contenedor, preguntasEjercicio, cap);
    prepararImagenesCapsula(contenedor, cap);
    activarRetoPractico(contenedor);
    contenedor.querySelectorAll('.video-preview').forEach(boton => {
        boton.addEventListener('click', () => {
            const videoId = boton.dataset.videoId;
            const videoTitle = boton.dataset.videoTitle;

            if (!videoId || !videoTitle) {
                console.error("Faltan los datos necesarios para reproducir el video.");
                return;
            }

            const reproductor = document.createElement('iframe');
            reproductor.className = "w-full max-w-3xl rounded-xl border border-slate-200";
            reproductor.style.aspectRatio = "16 / 9";
            reproductor.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&playsinline=1`;
            reproductor.title = videoTitle;
            reproductor.loading = "lazy";
            reproductor.referrerPolicy = "strict-origin-when-cross-origin";
            reproductor.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
            reproductor.allowFullscreen = true;
            boton.replaceWith(reproductor);
        });
    });
    activarImagenesAmpliables(contenedor);
    cap.activar?.(contenedor);
    navegarA('capsula', { capsulaId: id, ...opcionesNavegacion });
    return true;
}

function renderDetalleCapsulaAnterior(cap, preguntasEjercicio) {
    return `
        <div class="text-white p-6 border-b-4 border-dorado-500" style="background-color: #630037;">
            <span class="text-xs font-bold text-amber-300 uppercase tracking-wider">${cap.area}</span>
            <h2 class="text-2xl font-bold mt-1">${cap.titulo}</h2>
            <p class="text-xs text-vino-200 mt-2">Validado por la Academia UNRC | Nivel ${cap.nivel} • ${cap.duracion}</p>
        </div>
        <div class="p-6 sm:p-8 space-y-8">
            <div class="space-y-2">
                <h3 class="text-base font-bold text-vino-900 flex items-center">
                    <span class="bg-vino-800 text-white rounded-full w-6 h-6 inline-flex items-center justify-center text-xs mr-2">1</span>
                    Explicación Breve
                </h3>
                <p class="text-sm text-slate-700 leading-relaxed pl-8">${cap.explicacion}</p>
            </div>

            <div class="space-y-2">
                <h3 class="text-base font-bold text-vino-900 flex items-center mb-3">
                    <span class="bg-vino-800 text-white rounded-full w-6 h-6 inline-flex items-center justify-center text-xs mr-2">2</span>
                    Recurso Multimedia / Interactivo
                </h3>
                <div class="pl-8">${cap.recursoHtml}</div>
                ${cap.videoId ? `
                    <div class="pl-8 space-y-2">
                        <p class="text-sm font-semibold text-slate-800">Video complementario en español: ${cap.videoTitulo}</p>
                        <div class="w-full max-w-3xl">
                            <button
                                type="button"
                                class="video-preview group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-slate-900 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                                style="aspect-ratio: 16 / 9;"
                                data-video-id="${cap.videoId}"
                                data-video-title="${cap.videoTitulo}"
                                aria-label="Reproducir video: ${cap.videoTitulo}">
                                <img
                                    class="video-thumbnail absolute inset-0 h-full w-full object-cover"
                                    src="https://i.ytimg.com/vi/${cap.videoId}/hqdefault.jpg"
                                    alt=""
                                    loading="eager">
                                <span class="absolute inset-0 flex items-center justify-center bg-transparent transition-colors group-hover:bg-black/10">
                                    <span class="flex h-14 w-20 items-center justify-center rounded-xl bg-red-600 shadow-lg transition-transform group-hover:scale-110">
                                        <svg aria-hidden="true" viewBox="0 0 24 24" class="h-8 w-8 fill-white">
                                            <path d="M8 5v14l11-7z"></path>
                                        </svg>
                                    </span>
                                </span>
                            </button>
                        </div>
                        <a href="https://www.youtube.com/watch?v=${cap.videoId}" target="_blank" rel="noopener noreferrer" class="inline-block text-sm text-blue-700 underline hover:text-blue-900">
                            Si el video no se reproduce, ábrelo en YouTube
                        </a>
                    </div>
                ` : ''}
            </div>

            <div class="space-y-3">
                <h3 class="text-base font-bold text-vino-900 flex items-center">
                    <span class="bg-vino-800 text-white rounded-full w-6 h-6 inline-flex items-center justify-center text-xs mr-2">3</span>
                    Ejercicio Práctico
                </h3>
                <div class="pl-8 bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                    ${preguntasEjercicio.map((pregunta, preguntaIdx) => `
                        <div class="practice-question">
                            ${preguntasEjercicio.length > 1 ? `<p class="mb-2 text-xs font-bold text-vino-800">Pregunta ${preguntaIdx + 1}</p>` : ''}
                            <p class="text-xs font-bold text-slate-800">${pregunta.pregunta}</p>
                            <div class="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                                ${pregunta.opciones.map((opcion, idx) => `
                                    <button data-question-index="${preguntaIdx}" data-option-index="${idx}" class="practice-answer-option text-left p-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 transition text-slate-700">
                                        ${opcion}
                                    </button>
                                `).join('')}
                            </div>
                            <p class="practice-answer-feedback practice-feedback text-sm" role="status" aria-live="polite" hidden></p>
                        </div>
                    `).join('')}
                </div>
            </div>

            ${cap.actividadInteractiva ? `
                <div class="space-y-3">
                    <h3 class="text-base font-bold text-vino-900">Reto práctico</h3>
                    <div class="pl-8 space-y-3">
                        <p class="text-sm text-slate-700 leading-relaxed">${cap.actividadInteractiva.instrucciones}</p>
                        <details class="rounded-xl border border-blue-200 bg-blue-50 p-4">
                            <summary class="cursor-pointer text-sm font-semibold text-blue-900">
                                Ver una posible solución
                            </summary>
                            <p class="mt-3 text-sm text-slate-700 leading-relaxed">${cap.actividadInteractiva.solucion}</p>
                        </details>
                    </div>
                </div>
            ` : ''}

            ${cap.referencias?.length ? `
                <div class="space-y-3">
                    <h3 class="text-base font-bold text-vino-900">Referencias bibliográficas</h3>
                    <ul class="pl-8 list-disc space-y-2 text-sm text-slate-700">
                        ${cap.referencias.map(referencia => `
                            <li>
                                <a href="${referencia.url}" target="_blank" rel="noopener noreferrer" class="text-blue-700 underline hover:text-blue-900">
                                    ${referencia.titulo}
                                </a>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            ` : ''}
        </div>
    `;
}
