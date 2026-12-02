export function renderCatalogo(filtradas, area) {
    const esCatalogoSocial = area === 'Humanidades, ciencias sociales y formación ética';

    const grid = document.getElementById('gridCapsulas');
    grid.innerHTML = '';
    if(filtradas.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 text-slate-500">
            <i class="fas fa-folder-open text-4xl mb-3 text-slate-300"></i>
            <p>No se encontraron cápsulas que coincidan con tu búsqueda.</p>
        </div>`;
        return;
    }

    let materiaActual = null;
    filtradas.forEach(cap => {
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
            grid.innerHTML += `
                <div class="col-span-full border-b border-emerald-200 pb-2 pt-4">
                    <h3 class="text-xl font-bold text-emerald-900">${cap.materia}</h3>
                </div>
            `;
            materiaActual = cap.materia;
        }

        grid.innerHTML += `
            <div class="bg-white rounded-2xl shadow-md border border-slate-200 hover:shadow-xl transition duration-300 flex flex-col overflow-hidden group">
                <div class="${colorHeader} p-4 flex justify-between items-center border-b">
                    <span class="text-[11px] font-semibold uppercase tracking-wider bg-black/20 px-2.5 py-0.5 rounded">${cap.area}</span>
                    <span class="text-xs text-slate-200"><i class="far fa-clock mr-1"></i>${cap.duracion}</span>
                </div>
                <div class="p-5 flex-grow flex flex-col justify-between">
                    <div>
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
        `;
    });
}
