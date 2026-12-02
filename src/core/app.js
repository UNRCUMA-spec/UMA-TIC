import { listaCapsulas, obtenerFormatos } from '../services/catalogo.js';
import { filtrarCatalogo } from '../services/busqueda.js';
import { renderCatalogo } from '../components/catalogo.js';
import { verDetalleCapsula } from '../components/detalle-capsula.js';
import { iniciarVisorImagenes } from '../components/imagenes.js';
import { navegarA, filtrarPorArea, toggleMenuMobil } from './navegacion.js';

function actualizarCatalogo() {
    const area = document.getElementById('filtroAreaSelect').value;
    const formato = document.getElementById('filtroFormatoSelect').value;
    const query = document.getElementById('busquedaCentral').value || document.getElementById('busquedaHeader').value;
    renderCatalogo(filtrarCatalogo(listaCapsulas, { area, formato, query }), area);
}

function buscar(texto = document.getElementById('busquedaCentral').value) {
    document.getElementById('busquedaCentral').value = texto;
    document.getElementById('busquedaHeader').value = texto;
    document.getElementById('filtroAreaSelect').value = 'Todas';
    document.getElementById('filtroFormatoSelect').value = 'Todos';
    navegarA('catalogo');
}

const formatos = document.getElementById('filtroFormatoSelect');
formatos.replaceChildren(new Option('Todos los formatos', 'Todos'), ...obtenerFormatos().map(formato => new Option(formato, formato)));
document.addEventListener('uma:catalogo', actualizarCatalogo);
document.getElementById('filtroAreaSelect').addEventListener('change', actualizarCatalogo);
formatos.addEventListener('change', actualizarCatalogo);
for (const id of ['busquedaCentral', 'busquedaHeader']) {
    document.getElementById(id).addEventListener('keydown', evento => {
        if (evento.key === 'Enter') buscar(evento.currentTarget.value);
    });
}

document.addEventListener('click', evento => {
    const control = evento.target.closest('[data-pagina], [data-area], [data-etiqueta], [data-buscar], [data-menu], [data-capsula]');
    if (!control) return;
    if (control.dataset.pagina) navegarA(control.dataset.pagina);
    if (control.dataset.area) filtrarPorArea(control.dataset.area);
    if (control.dataset.etiqueta) buscar(control.dataset.etiqueta);
    if (control.hasAttribute('data-buscar')) buscar();
    if (control.hasAttribute('data-menu')) toggleMenuMobil();
    if (control.dataset.capsula) verDetalleCapsula(control.dataset.capsula);
    if (control.closest('#mobileMenu')) toggleMenuMobil();
});

document.addEventListener('keydown', evento => {
    const control = evento.target.closest('div[data-pagina], div[data-area]');
    if (control && (evento.key === 'Enter' || evento.key === ' ')) {
        evento.preventDefault();
        control.click();
    }
});

iniciarVisorImagenes();
if (new URLSearchParams(window.location.search).get('area') === 'sociales') {
    filtrarPorArea('Humanidades, ciencias sociales y formación ética');
} else {
    actualizarCatalogo();
}
