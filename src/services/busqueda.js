import { ordenMateriasSociales } from '../core/config.js';

export function normalizarTexto(texto = '') {
    return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es').trim();
}

export function filtrarCatalogo(capsulas, { area = 'Todas', formato = 'Todos', query = '' } = {}) {
    const busqueda = normalizarTexto(query);
    const filtradas = capsulas.filter(capsula =>
        (area === 'Todas' || capsula.area === area) &&
        (formato === 'Todos' || capsula.formato === formato) &&
        (!busqueda || [capsula.titulo, capsula.explicacion, capsula.materia, ...(capsula.tags || [])]
            .some(texto => normalizarTexto(texto).includes(busqueda)))
    );
    if (area === 'Humanidades, ciencias sociales y formación ética') {
        const ordenMateria = materia => {
            const posicion = ordenMateriasSociales.indexOf(materia);
            return posicion < 0 ? ordenMateriasSociales.length : posicion;
        };
        // El orden editorial es independiente del ID de ruta. Conserva la
        // secuencia existente y usa el ID solo como desempate estable.
        filtradas.sort((a, b) => ordenMateria(a.materia) - ordenMateria(b.materia)
            || (a.orden ?? Number.MAX_SAFE_INTEGER) - (b.orden ?? Number.MAX_SAFE_INTEGER)
            || String(a.id).localeCompare(String(b.id), 'es'));
    }
    return filtradas;
}
