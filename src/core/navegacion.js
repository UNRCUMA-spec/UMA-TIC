const AREA_SOCIAL = 'Humanidades, ciencias sociales y formación ética';
const PAGINAS = new Set(['inicio', 'catalogo', 'capsula', 'acerca']);

export function leerRuta(urlActual) {
    const parametros = new URL(urlActual).searchParams;
    const capsulaId = parametros.get('capsula');
    const paginaSolicitada = parametros.get('pagina');
    const tieneEstadoCatalogo = ['area', 'formato', 'q'].some(clave => parametros.has(clave));
    let pagina = capsulaId
        ? 'capsula'
        : PAGINAS.has(paginaSolicitada)
            ? paginaSolicitada
            : tieneEstadoCatalogo ? 'catalogo' : 'inicio';

    if (pagina === 'capsula' && !capsulaId) pagina = 'catalogo';

    const area = parametros.get('area');
    return {
        pagina,
        capsulaId,
        area: area === 'sociales' ? AREA_SOCIAL : area || 'Todas',
        formato: parametros.get('formato') || 'Todos',
        query: parametros.get('q') || ''
    };
}

export function crearUrlRuta(urlActual, { pagina, capsulaId, area = 'Todas', formato = 'Todos', query = '' }) {
    const url = new URL(urlActual);
    const parametros = url.searchParams;
    parametros.set('pagina', pagina);

    if (pagina === 'capsula' && capsulaId) parametros.set('capsula', capsulaId);
    else parametros.delete('capsula');

    if (pagina === 'catalogo') {
        if (area !== 'Todas') parametros.set('area', area);
        else parametros.delete('area');
        if (formato !== 'Todos') parametros.set('formato', formato);
        else parametros.delete('formato');
        if (query.trim()) parametros.set('q', query.trim());
        else parametros.delete('q');
    } else {
        parametros.delete('area');
        parametros.delete('formato');
        parametros.delete('q');
    }

    url.hash = '';
    return url;
}

export function navegarA(idSeccion, { capsulaId, actualizarUrl = true, reemplazar = false, desplazar = true } = {}) {
    const destino = document.getElementById('sec-' + idSeccion);
    if (!destino) return false;

    if (actualizarUrl) {
        const url = crearUrlRuta(window.location.href, {
            pagina: idSeccion,
            capsulaId,
            area: document.getElementById('filtroAreaSelect')?.value || 'Todas',
            formato: document.getElementById('filtroFormatoSelect')?.value || 'Todos',
            query: document.getElementById('busquedaCentral')?.value
                || document.getElementById('busquedaHeader')?.value
                || document.getElementById('busquedaCatalogo')?.value
                || ''
        });
        if (url.href !== window.location.href || reemplazar) {
            const metodo = reemplazar ? 'replaceState' : 'pushState';
            window.history[metodo]({}, '', url.href);
        }
    }

    document.querySelectorAll('.seccion-pagina').forEach(seccion => seccion.classList.add('hidden'));
    destino.classList.remove('hidden');
    if (idSeccion === 'catalogo') document.dispatchEvent(new Event('uma:catalogo'));
    if (desplazar) window.scrollTo({ top: 0, behavior: 'smooth' });
    return true;
}

export function toggleMenuMobil() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
    document.getElementById('btnMobileMenu').setAttribute('aria-expanded', String(!menu.classList.contains('hidden')));
}

export function filtrarPorArea(area) {
    document.getElementById('filtroAreaSelect').value = area;
    document.getElementById('filtroFormatoSelect').value = 'Todos';
    document.getElementById('busquedaCentral').value = '';
    document.getElementById('busquedaHeader').value = '';
    document.getElementById('busquedaCatalogo').value = '';
    navegarA('catalogo');
}
