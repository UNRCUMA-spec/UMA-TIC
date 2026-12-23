const AREA_SOCIAL = 'Humanidades, ciencias sociales y formación ética';

const portadasSociales = {
    'APA 7': {
        src: 'capsulas/sociales/portadas/portada-apa-7.jpg',
        alt: 'Libro abierto con una cita textual y una referencia académica.'
    },
    'Perspectiva de género': {
        src: 'capsulas/sociales/portadas/portada-perspectiva-genero.jpg',
        alt: 'Tres conceptos conectados representan cuerpo, identidad y roles sociales.'
    },
    'Desarrollo sostenible': {
        src: 'capsulas/sociales/portadas/portada-desarrollo-sostenible.jpg',
        alt: 'Una hoja sobre tres pilares representa el equilibrio de la sostenibilidad.'
    },
    'Equidad': {
        src: 'capsulas/sociales/portadas/portada-equidad.jpg',
        alt: 'Una balanza y caminos accesibles representan igualdad y equidad.'
    },
    'Expresión oral y escrita': {
        src: 'capsulas/sociales/portadas/portada-expresion-oral-escrita.jpg',
        alt: 'Un globo de diálogo junto a una hoja representa la comunicación oral y escrita.'
    },
    'Responsabilidad social': {
        src: 'capsulas/sociales/portadas/portada-responsabilidad-social.jpg',
        alt: 'Personas conectadas representan participación y responsabilidad comunitaria.'
    }
};

export function renderCatalogo(filtradas, area) {
    const esCatalogoSocial = area === AREA_SOCIAL;

    const grid = document.getElementById('gridCapsulas');
    if(filtradas.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 text-slate-500">
            <i class="fas fa-folder-open text-4xl mb-3 text-slate-300"></i>
            <p>No se encontraron cápsulas que coincidan con tu búsqueda.</p>
        </div>`;
        return;
    }

    const tarjetas = [];
    let materiaActual = null;
    filtradas.forEach(cap => {
        const portadaSocial = cap.area === AREA_SOCIAL ? portadasSociales[cap.materia] : null;
        let colorHeader = 'bg-slate-800 border-slate-600 text-amber-200';
        let colorBoton = 'bg-slate-800 hover:bg-slate-900 border-slate-700 text-white';
        let colorFormato = 'text-slate-800';

        if(cap.area.includes('Programación')) {
            colorHeader = 'bg-blue-900 border-blue-500/40 text-amber-200';
            colorBoton = 'bg-blue-600 hover:bg-blue-700 border-blue-400 text-white';
            colorFormato = 'text-blue-700';
        } else if(cap.area.includes('Matemáticas')) {
            colorHeader = 'bg-amber-900 border-amber-500/40 text-amber-200';
            colorBoton = 'bg-amber-600 hover:bg-amber-700 border-amber-400 text-white';
            colorFormato = 'text-amber-700';
        } else if(cap.area.includes('Infraestructura')) {
            colorHeader = 'bg-indigo-900 border-indigo-500/40 text-amber-200';
            colorBoton = 'bg-indigo-600 hover:bg-indigo-700 border-indigo-400 text-white';
            colorFormato = 'text-indigo-700';
        } else if(cap.area.includes('Datos')) {
            colorHeader = 'bg-purple-900 border-purple-500/40 text-amber-200';
            colorBoton = 'bg-purple-600 hover:bg-purple-700 border-purple-400 text-white';
            colorFormato = 'text-purple-700';
        } else if(cap.area.includes('Gestión')) {
            colorHeader = 'bg-slate-800 border-slate-500/40 text-amber-200';
            colorBoton = 'bg-slate-700 hover:bg-slate-800 border-slate-600 text-white';
            colorFormato = 'text-slate-700';
        } else if(cap.area.includes('Humanidades')) {
            colorHeader = 'bg-emerald-900 border-emerald-500/40 text-amber-200';
            colorBoton = 'bg-emerald-600 hover:bg-emerald-700 border-emerald-400 text-white';
            colorFormato = 'text-emerald-700';
        } else if(cap.area.includes('Investigación')) {
            colorHeader = 'bg-rose-900 border-rose-500/40 text-amber-200';
            colorBoton = 'bg-rose-600 hover:bg-rose-700 border-rose-400 text-white';
            colorFormato = 'text-rose-700';
        }

        if(esCatalogoSocial && cap.materia !== materiaActual) {
            tarjetas.push(`
                <div class="col-span-full border-b border-emerald-200 pb-2 pt-4">
                    <h3 class="text-xl font-bold text-emerald-900">${cap.materia}</h3>
                </div>
            `);
            materiaActual = cap.materia;
        }

        tarjetas.push(`
            <div class="bg-white rounded-2xl shadow-md border border-slate-200 hover:shadow-xl transition duration-300 flex flex-col overflow-hidden group ${portadaSocial ? 'social-capsule-card' : ''}">
                ${portadaSocial ? `
                    <figure class="social-card-cover">
                        <img data-social-cover src="${portadaSocial.src}" alt="${portadaSocial.alt}" loading="lazy">
                        <span class="social-card-cover-fallback" role="img" aria-label="Carátula no disponible. ${portadaSocial.alt}">
                            <i class="fas fa-image" aria-hidden="true"></i>
                            <span>Carátula no disponible</span>
                        </span>
                    </figure>
                ` : `
                    ${cap.mostrarPortadaCatalogo && cap.imagenPortada ? `
                        <figure class="capsule-card-cover">
                            <img data-capsule-cover src="${cap.imagenPortada}" alt="${cap.imagenAlt || cap.titulo}" width="960" height="540" loading="lazy" decoding="async">
                            <span class="capsule-card-cover-fallback" role="img" aria-label="Carátula no disponible. ${cap.imagenAlt || cap.titulo}">
                                <i class="fas fa-image" aria-hidden="true"></i>
                                <span>Carátula no disponible</span>
                            </span>
                        </figure>
                    ` : ''}
                    <div class="${colorHeader} p-4 flex justify-between items-center border-b">
                        <span class="text-[11px] font-semibold uppercase tracking-wider bg-black/20 px-2.5 py-0.5 rounded">${cap.area}</span>
                        <span class="text-xs text-slate-200"><i class="far fa-clock mr-1"></i>${cap.duracion}</span>
                    </div>
                `}
                <div class="p-5 flex-grow flex flex-col justify-between">
                    <div>
                        ${portadaSocial ? `
                            <div class="social-card-meta">
                                <span class="social-card-topic">${cap.materia}</span>
                                <span class="social-card-duration"><i class="far fa-clock" aria-hidden="true"></i>${cap.duracion}</span>
                            </div>
                        ` : ''}
                        <h3 class="font-bold text-slate-900 text-base group-hover:text-vino-800 transition mb-2">${cap.titulo}</h3>
                        <p class="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">${cap.explicacion}</p>
                    </div>
                    <div>
                        <div class="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-3 mb-4">
                            <span>Nivel: <strong class="text-slate-700">${cap.nivel}</strong></span>
                            <span>Formato: <strong class="${colorFormato}">${cap.formato}</strong></span>
                        </div>
                        <button data-capsula="${cap.id}" class="w-full ${colorBoton} font-medium text-xs py-2.5 rounded-lg transition text-center shadow border">
                            Ver Cápsula / Iniciar
                        </button>
                    </div>
                </div>
            </div>
        `);
    });

    grid.innerHTML = tarjetas.join('');

    grid.querySelectorAll('[data-social-cover]').forEach(image => {
        image.addEventListener('error', () => {
            image.hidden = true;
            image.closest('.social-card-cover').classList.add('is-fallback');
        }, { once: true });
    });

    grid.querySelectorAll('[data-capsule-cover]').forEach(image => {
        const mostrarAviso = () => {
            image.hidden = true;
            image.closest('.capsule-card-cover').classList.add('is-fallback');
        };
        image.addEventListener('error', mostrarAviso, { once: true });
        if (image.complete && image.naturalWidth === 0) mostrarAviso();
    });

}
