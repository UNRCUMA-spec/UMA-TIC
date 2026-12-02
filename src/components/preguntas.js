export function activarRetroalimentacionPreguntas(contenedor, preguntasEjercicio, cap) {
    contenedor.querySelectorAll('.practice-answer-option').forEach(boton => {
        boton.addEventListener('click', () => {
            const preguntaIndex = Number(boton.dataset.questionIndex);
            const opcionIndex = Number(boton.dataset.optionIndex);
            const pregunta = preguntasEjercicio[preguntaIndex];
            const tarjeta = boton.closest('.practice-question');
            const panel = tarjeta?.querySelector('.practice-answer-feedback');

            if (!pregunta || !panel || !Number.isInteger(opcionIndex)) {
                console.error('No se pudo asociar la respuesta seleccionada con su pregunta.');
                return;
            }

            const esCorrecta = opcionIndex === pregunta.respuestaCorrecta;
            const mensaje = esCorrecta
                ? pregunta.retroalimentacionCorrecta || cap.retroalimentacionCorrecta || '¡Respuesta correcta!'
                : pregunta.retroalimentacionIncorrecta || cap.retroalimentacionIncorrecta || 'Respuesta incorrecta. Revisa la explicación e inténtalo de nuevo.';

            tarjeta.querySelectorAll('.practice-answer-option').forEach(opcion => {
                opcion.classList.remove('practice-answer--correct', 'practice-answer--incorrect');
            });
            boton.classList.add(esCorrecta ? 'practice-answer--correct' : 'practice-answer--incorrect');
            panel.textContent = mensaje;
            panel.hidden = false;
            panel.classList.toggle('practice-feedback--success', esCorrecta);
            panel.classList.toggle('practice-feedback--error', !esCorrecta);
        });
    });
}
