export function renderRetoPractico(reto) {
    let contenido;

    if(reto.tipo === 'ordenar') {
        contenido = `
            <div
                data-practice-activity
                data-activity-type="ordenar"
                data-correct-order="${reto.respuestaCorrecta.join(',')}"
                class="space-y-3">
                <div
                    data-sort-list
                    data-initial-order="${reto.items.map(item => item.id).join(',')}"
                    role="list"
                    class="space-y-2">
                    ${reto.items.map((item, index) => `
                        <div
                            data-sort-item="${item.id}"
                            draggable="true"
                            role="listitem"
                            class="practice-sort-item flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                            <span data-sort-number class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-800">${index + 1}</span>
                            <span class="flex-1 text-sm text-slate-700">${item.texto}</span>
                            <span class="hidden text-slate-400 sm:inline" aria-hidden="true"><i class="fas fa-grip-vertical"></i></span>
                            <div class="flex shrink-0 gap-1">
                                <button type="button" data-sort-move="up" aria-label="Mover arriba" class="rounded-md px-2 py-1 text-slate-600 hover:bg-indigo-50 hover:text-indigo-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">↑</button>
                                <button type="button" data-sort-move="down" aria-label="Mover abajo" class="rounded-md px-2 py-1 text-slate-600 hover:bg-indigo-50 hover:text-indigo-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">↓</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <p class="text-xs text-slate-500">Arrastra las tarjetas o usa las flechas para ordenarlas.</p>
            </div>
        `;
    } else if(reto.tipo === 'codigo') {
        contenido = `
            <div
                data-practice-activity
                data-activity-type="codigo"
                data-required-tokens="${reto.requeridas.join('|')}"
                class="space-y-3">
                <label for="practice-code-answer" class="block text-sm font-semibold text-slate-700">Tu solución</label>
                <textarea
                    id="practice-code-answer"
                    data-code-answer
                    rows="7"
                    spellcheck="false"
                    autocapitalize="off"
                    placeholder="${reto.placeholder}"
                    class="practice-code w-full resize-y rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm text-emerald-200 shadow-inner placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"></textarea>
                <p class="text-xs text-slate-500">La revisión es local y comprueba los elementos esenciales; no ejecuta el código.</p>
            </div>
        `;
    } else if(reto.tipo === 'clasificar') {
        contenido = `
            <div data-practice-activity data-activity-type="clasificar" class="space-y-4">
                <div data-classify-pool class="flex min-h-20 flex-wrap gap-2 rounded-xl border border-dashed border-slate-300 bg-white/70 p-3">
                    <p class="w-full self-center text-xs text-slate-500">Suelta aquí las tarjetas que quieras devolver para cambiar su clasificación.</p>
                    ${reto.items.map(item => `
                        <button
                            type="button"
                            data-classify-item="${item.id}"
                            data-correct-category="${item.categoria}"
                            draggable="true"
                            class="practice-classify-item rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-sm text-slate-700 shadow-sm hover:border-indigo-300 hover:bg-indigo-50">
                            ${item.texto}
                        </button>
                    `).join('')}
                </div>
                <div class="grid gap-3 sm:grid-cols-2">
                    ${reto.categorias.map(categoria => `
                        <div
                            data-classify-zone="${categoria.id}"
                            class="practice-drop-zone min-h-32 rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/70 p-3 transition-colors">
                            <h4 class="mb-2 text-sm font-bold text-indigo-950">${categoria.nombre}</h4>
                            <p data-zone-empty class="text-xs text-slate-500">Suelta aquí o selecciona una tarjeta y toca esta categoría.</p>
                            <div data-classify-drop-items class="flex flex-wrap gap-2"></div>
                        </div>
                    `).join('')}
                </div>
                <p class="text-xs text-slate-500">Puedes arrastrar las tarjetas o seleccionarlas y tocar una categoría.</p>
            </div>
        `;
    } else {
        throw new Error(`Tipo de reto práctico no reconocido: ${reto.tipo}`);
    }

    return `
        <section class="practice-card overflow-hidden rounded-2xl border border-indigo-200 bg-white shadow-md">
            <div class="bg-gradient-to-r from-vino-950 via-indigo-950 to-sky-900 p-5 text-white">
                <div class="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-200">
                    <i class="fas fa-wand-magic-sparkles" aria-hidden="true"></i>
                    Laboratorio interactivo
                </div>
                <h3 class="text-lg font-bold">${reto.titulo}</h3>
                <p class="mt-2 text-sm leading-relaxed text-indigo-100">${reto.instrucciones}</p>
            </div>
            <div class="space-y-4 bg-gradient-to-br from-white to-indigo-50/70 p-5">
                ${contenido}
                <div class="flex flex-wrap items-center gap-3">
                    <button type="button" data-practice-check class="rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white shadow transition hover:-translate-y-0.5 hover:bg-indigo-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700">
                        <i class="fas fa-check mr-1" aria-hidden="true"></i> Comprobar
                    </button>
                    <button type="button" data-practice-reset class="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500">
                        Reiniciar
                    </button>
                    <p data-practice-status role="status" aria-live="polite" class="practice-feedback min-h-5 text-sm font-semibold"></p>
                </div>
            </div>
        </section>
    `;
}

export function activarRetoPractico(contenedor) {
    const actividad = contenedor.querySelector('[data-practice-activity]');
    if(!actividad) return;

    const estado = actividad.parentElement.querySelector('[data-practice-status]');
    let elementoSeleccionado = null;
    let elementoArrastrado = null;

    function mostrarEstado(correcto, mensaje) {
        estado.textContent = mensaje;
        estado.classList.remove('practice-feedback--success', 'practice-feedback--error');
        estado.classList.add(correcto ? 'practice-feedback--success' : 'practice-feedback--error');
    }

    function limpiarEstado() {
        estado.textContent = '';
        estado.classList.remove('practice-feedback--success', 'practice-feedback--error');
    }

    function actualizarZona(zona) {
        const vacia = zona.querySelector('[data-zone-empty]');
        vacia.hidden = zona.querySelectorAll('[data-classify-item]').length > 0;
    }

    function actualizarNumeracion(lista) {
        lista.querySelectorAll('[data-sort-item]').forEach((item, index) => {
            item.querySelector('[data-sort-number]').textContent = index + 1;
        });
    }

    function asignarCategoria(elemento, zona) {
        const destino = zona.querySelector('[data-classify-drop-items]');
        const zonaAnterior = elemento.closest('[data-classify-zone]');
        destino.appendChild(elemento);
        elemento.dataset.categoryId = zona.dataset.classifyZone;
        elemento.classList.remove('is-selected');
        if(zonaAnterior) actualizarZona(zonaAnterior);
        actualizarZona(zona);
        elementoSeleccionado = null;
    }

    function devolverAlGrupo(elemento) {
        const grupo = actividad.querySelector('[data-classify-pool]');
        const zonaAnterior = elemento.closest('[data-classify-zone]');
        grupo.appendChild(elemento);
        elemento.dataset.categoryId = '';
        elemento.classList.remove('is-selected');
        if(zonaAnterior) actualizarZona(zonaAnterior);
        elementoSeleccionado = null;
    }

    function comprobarActividad() {
        if(actividad.dataset.activityType === 'ordenar') {
            const lista = actividad.querySelector('[data-sort-list]');
            const ordenActual = Array.from(lista.querySelectorAll('[data-sort-item]'))
                .map(item => item.dataset.sortItem);
            const ordenEsperado = actividad.dataset.correctOrder.split(',');
            const correcto = ordenActual.join(',') === ordenEsperado.join(',');
            mostrarEstado(
                correcto,
                correcto ? '¡Excelente! El orden es correcto.' : 'Aún no está en el orden esperado. Revisa la secuencia.'
            );
            return;
        }

        if(actividad.dataset.activityType === 'codigo') {
            const codigo = actividad.querySelector('[data-code-answer]').value
                .trim()
                .toUpperCase()
                .replace(/\s+/g, ' ')
                .replace(/\s*=\s*/g, ' = ');
            const faltantes = actividad.dataset.requiredTokens
                .split('|')
                .filter(token => !codigo.includes(token));
            const correcto = faltantes.length === 0;
            mostrarEstado(
                correcto,
                correcto ? '¡Muy bien! Tu solución incluye los elementos requeridos.' : `Revisa tu solución; falta incluir: ${faltantes.join(', ')}.`
            );
            return;
        }

        const elementos = Array.from(actividad.querySelectorAll('[data-classify-item]'));
        const completo = elementos.every(item => item.dataset.categoryId);
        const correcto = completo && elementos.every(item => item.dataset.categoryId === item.dataset.correctCategory);
        mostrarEstado(
            correcto,
            correcto ? '¡Clasificación correcta! Buen trabajo.' : completo ? 'Hay tarjetas en una categoría incorrecta. Vuelve a intentarlo.' : 'Clasifica todas las tarjetas antes de comprobar.'
        );
    }

    actividad.parentElement.querySelector('[data-practice-check]').addEventListener('click', comprobarActividad);
    actividad.parentElement.querySelector('[data-practice-reset]').addEventListener('click', () => {
        if(actividad.dataset.activityType === 'ordenar') {
            const lista = actividad.querySelector('[data-sort-list]');
            const items = new Map(Array.from(lista.querySelectorAll('[data-sort-item]')).map(item => [item.dataset.sortItem, item]));
            lista.dataset.initialOrder.split(',').forEach(id => lista.appendChild(items.get(id)));
            actualizarNumeracion(lista);
        } else if(actividad.dataset.activityType === 'codigo') {
            actividad.querySelector('[data-code-answer]').value = '';
        } else {
            actividad.querySelectorAll('[data-classify-item]').forEach(devolverAlGrupo);
        }
        limpiarEstado();
    });

    actividad.addEventListener('click', evento => {
        const botonMover = evento.target.closest('[data-sort-move]');
        if(botonMover) {
            const item = botonMover.closest('[data-sort-item]');
            const hermanos = Array.from(item.parentElement.querySelectorAll('[data-sort-item]'));
            const indice = hermanos.indexOf(item);
            if(botonMover.dataset.sortMove === 'up' && indice > 0) {
                item.parentElement.insertBefore(item, hermanos[indice - 1]);
            } else if(botonMover.dataset.sortMove === 'down' && indice < hermanos.length - 1) {
                item.parentElement.insertBefore(hermanos[indice + 1], item);
            }
            actualizarNumeracion(item.parentElement);
            limpiarEstado();
            return;
        }

        if(actividad.dataset.activityType !== 'clasificar') return;

        const item = evento.target.closest('[data-classify-item]');
        if(item) {
            if(elementoSeleccionado) elementoSeleccionado.classList.remove('is-selected');
            elementoSeleccionado = elementoSeleccionado === item ? null : item;
            if(elementoSeleccionado) elementoSeleccionado.classList.add('is-selected');
            return;
        }

        const zona = evento.target.closest('[data-classify-zone]');
        if(zona && elementoSeleccionado) {
            asignarCategoria(elementoSeleccionado, zona);
            limpiarEstado();
            return;
        }

        const grupo = evento.target.closest('[data-classify-pool]');
        if(grupo && elementoSeleccionado) {
            devolverAlGrupo(elementoSeleccionado);
            limpiarEstado();
        }
    });

    actividad.addEventListener('dragstart', evento => {
        const item = evento.target.closest('[data-sort-item], [data-classify-item]');
        if(!item) return;
        elementoArrastrado = item;
        if(evento.dataTransfer) {
            evento.dataTransfer.effectAllowed = 'move';
            evento.dataTransfer.setData('text/plain', item.dataset.sortItem || item.dataset.classifyItem);
        }
    });

    actividad.addEventListener('dragend', () => {
        elementoArrastrado = null;
    });

    actividad.addEventListener('dragover', evento => {
        if(evento.target.closest('[data-sort-list], [data-classify-zone], [data-classify-pool]')) {
            evento.preventDefault();
        }
    });

    actividad.addEventListener('drop', evento => {
        if(!elementoArrastrado) return;

        if(actividad.dataset.activityType === 'ordenar') {
            const lista = evento.target.closest('[data-sort-list]');
            const destino = evento.target.closest('[data-sort-item]');
            if(!lista || elementoArrastrado.parentElement !== lista) return;
            evento.preventDefault();
            if(destino && destino !== elementoArrastrado) {
                const items = Array.from(lista.querySelectorAll('[data-sort-item]'));
                if(items.indexOf(elementoArrastrado) < items.indexOf(destino)) {
                    lista.insertBefore(elementoArrastrado, destino.nextSibling);
                } else {
                    lista.insertBefore(elementoArrastrado, destino);
                }
            }
            actualizarNumeracion(lista);
            limpiarEstado();
            return;
        }

        if(actividad.dataset.activityType === 'clasificar') {
            const zona = evento.target.closest('[data-classify-zone]');
            const grupo = evento.target.closest('[data-classify-pool]');
            if(zona) {
                evento.preventDefault();
                asignarCategoria(elementoArrastrado, zona);
                limpiarEstado();
            } else if(grupo) {
                evento.preventDefault();
                devolverAlGrupo(elementoArrastrado);
                limpiarEstado();
            }
        }
    });
}
