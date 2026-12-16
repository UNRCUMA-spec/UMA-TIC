import { listaCapsulas, obtenerFormatos } from '../services/catalogo.js';
import { filtrarCatalogo } from '../services/busqueda.js';
import { renderCatalogo } from '../components/catalogo.js';
import { verDetalleCapsula } from '../components/detalle-capsula.js';
import { iniciarVisorImagenes } from '../components/imagenes.js';
import { leerRuta, navegarA, filtrarPorArea, toggleMenuMobil } from './navegacion.js';

function actualizarCatalogo() {
    const area = document.getElementById('filtroAreaSelect').value;
    const formato = document.getElementById('filtroFormatoSelect').value;
    const query = document.getElementById('busquedaCentral').value;
    renderCatalogo(filtrarCatalogo(listaCapsulas, { area, formato, query }), area);
}

const camposBusqueda = ['busquedaCentral', 'busquedaHeader', 'busquedaCatalogo'];
let temporizadorBusqueda;

function sincronizarBusqueda(texto) {
    camposBusqueda.forEach(id => {
        document.getElementById(id).value = texto;
    });
}

function enfocarBusquedaCatalogo(posicion) {
    const campo = document.getElementById('busquedaCatalogo');
    campo.focus({ preventScroll: true });
    const cursor = Number.isInteger(posicion) ? Math.min(posicion, campo.value.length) : campo.value.length;
    campo.setSelectionRange(cursor, cursor);
}

function buscar(texto = document.getElementById('busquedaCentral').value) {
    clearTimeout(temporizadorBusqueda);
    sincronizarBusqueda(texto);
    document.getElementById('filtroAreaSelect').value = 'Todas';
    document.getElementById('filtroFormatoSelect').value = 'Todos';
    const catalogoVisible = !document.getElementById('sec-catalogo').classList.contains('hidden');
    navegarA('catalogo', { reemplazar: catalogoVisible, desplazar: !catalogoVisible });
    if (!catalogoVisible) enfocarBusquedaCatalogo();
}

function programarBusqueda(input) {
    const texto = input.value;
    const posicion = input.selectionStart;
    sincronizarBusqueda(texto);
    clearTimeout(temporizadorBusqueda);
    temporizadorBusqueda = setTimeout(() => {
        const catalogoVisible = !document.getElementById('sec-catalogo').classList.contains('hidden');
        if (!catalogoVisible) {
            document.getElementById('filtroAreaSelect').value = 'Todas';
            document.getElementById('filtroFormatoSelect').value = 'Todos';
        }
        navegarA('catalogo', { reemplazar: catalogoVisible, desplazar: !catalogoVisible });
        if (!catalogoVisible) enfocarBusquedaCatalogo(posicion);
    }, 180);
}

const formatos = document.getElementById('filtroFormatoSelect');
formatos.replaceChildren(new Option('Todos los formatos', 'Todos'), ...obtenerFormatos().map(formato => new Option(formato, formato)));
document.addEventListener('uma:catalogo', actualizarCatalogo);
document.getElementById('filtroAreaSelect').addEventListener('change', () => {
    clearTimeout(temporizadorBusqueda);
    navegarA('catalogo', { desplazar: false });
});
formatos.addEventListener('change', () => {
    clearTimeout(temporizadorBusqueda);
    navegarA('catalogo', { desplazar: false });
});
for (const id of camposBusqueda) {
    const campo = document.getElementById(id);
    campo.addEventListener('input', () => programarBusqueda(campo));
    campo.addEventListener('keydown', evento => {
        if (evento.key === 'Enter') {
            evento.preventDefault();
            buscar(evento.currentTarget.value);
        }
    });
}

document.addEventListener('click', evento => {
    const control = evento.target.closest('[data-pagina], [data-area], [data-etiqueta], [data-buscar], [data-menu], [data-capsula]');
    if (!control) return;
    if (control.dataset.pagina || control.dataset.area || control.dataset.capsula) clearTimeout(temporizadorBusqueda);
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

function restaurarRuta() {
    const ruta = leerRuta(window.location.href);
    const filtroArea = document.getElementById('filtroAreaSelect');
    const filtroFormato = document.getElementById('filtroFormatoSelect');
    const busqueda = document.getElementById('busquedaCentral');
    const busquedaHeader = document.getElementById('busquedaHeader');
    const busquedaCatalogo = document.getElementById('busquedaCatalogo');
    filtroArea.value = [...filtroArea.options].some(opcion => opcion.value === ruta.area) ? ruta.area : 'Todas';
    filtroFormato.value = [...filtroFormato.options].some(opcion => opcion.value === ruta.formato) ? ruta.formato : 'Todos';
    busqueda.value = ruta.query;
    busquedaHeader.value = ruta.query;
    busquedaCatalogo.value = ruta.query;

    if (ruta.pagina === 'capsula') {
        if (verDetalleCapsula(ruta.capsulaId, { actualizarUrl: false, desplazar: false })) return;
        navegarA('catalogo', { reemplazar: true, desplazar: false });
        return;
    }

    navegarA(ruta.pagina, { actualizarUrl: false, desplazar: false });
}

window.addEventListener('popstate', restaurarRuta);
iniciarVisorImagenes();
restaurarRuta();
