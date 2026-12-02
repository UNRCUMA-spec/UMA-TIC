export function navegarA(idSeccion) {
    const destino = document.getElementById('sec-' + idSeccion);
    if (!destino) return;
    document.querySelectorAll('.seccion-pagina').forEach(seccion => seccion.classList.add('hidden'));
    destino.classList.remove('hidden');
    if (idSeccion === 'catalogo') document.dispatchEvent(new Event('uma:catalogo'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
    navegarA('catalogo');
}
