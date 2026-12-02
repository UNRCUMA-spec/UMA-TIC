export function prepararImagenesCapsula(contenedor, cap) {
    contenedor.querySelectorAll('.capsule-resource img').forEach(imagen => {
        imagen.loading = 'lazy';
        imagen.decoding = 'async';

        const mostrarAviso = () => {
            if (!imagen.isConnected) return;
            const aviso = document.createElement('div');
            aviso.className = 'capsule-image-fallback';
            aviso.setAttribute('role', 'img');
            aviso.setAttribute('aria-label', `Imagen no disponible: ${imagen.alt || cap.titulo}`);
            aviso.textContent = `No se pudo cargar el recurso visual de ${cap.titulo}.`;
            imagen.replaceWith(aviso);
            console.error(`No se pudo cargar la imagen de la cápsula "${cap.titulo}": ${imagen.currentSrc || imagen.src}`);
        };

        imagen.addEventListener('error', mostrarAviso, { once: true });
        if (imagen.complete && imagen.naturalWidth === 0) mostrarAviso();
    });
}

function abrirImagenAmpliada(imagen) {
    const visorImagen = document.getElementById('visorImagen');
    const imagenAmpliada = document.getElementById('imagenAmpliada');
    imagenAmpliada.src = imagen.currentSrc || imagen.src;
    imagenAmpliada.alt = imagen.alt || 'Imagen de la cápsula';

    imagen.focus();
    visorImagen.showModal();
    document.body.classList.add('visor-abierto');
}

export function activarImagenesAmpliables(contenedor) {
    contenedor.querySelectorAll('img:not(.video-thumbnail)').forEach(imagen => {
        imagen.classList.add('imagen-ampliable');
        imagen.tabIndex = 0;
        imagen.setAttribute('role', 'button');
        imagen.setAttribute(
            'aria-label',
            `Ampliar: ${imagen.alt || 'imagen de la cápsula'}`
        );

        imagen.addEventListener('click', () => {
            abrirImagenAmpliada(imagen);
        });

        imagen.addEventListener('keydown', evento => {
            if (evento.key === 'Enter' || evento.key === ' ') {
                evento.preventDefault();
                abrirImagenAmpliada(imagen);
            }
        });
    });
}

export function iniciarVisorImagenes() {
    const visor = document.getElementById('visorImagen');
    visor.addEventListener('close', () => document.body.classList.remove('visor-abierto'));
    document.querySelector('[data-cerrar-visor]').addEventListener('click', () => visor.close());
}
