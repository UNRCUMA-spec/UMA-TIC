export default {
  orden: 1,
  titulo: "Fundamentos de Inteligencia Artificial",
  area: "Datos, sistemas de información e inteligencia artificial",
  subtema: "Inteligencia Artificial",
  duracion: "5 minutos",
  nivel: "Inicial",
  formato: "Lectura breve con apoyo visual y quiz",
  mostrarPortadaCatalogo: true,
  imagenPortada: "assets/visuales/bases-de-datos/red-neuronal-ia.png",
  imagenAlt: "Diagrama de una red neuronal profunda",
  urlAbrir: "capsulas/bases-de-datos/inteligencia-artificial/fundamentos_ia.html",
  tags: ["IA", "Machine Learning", "Deep Learning", "Redes Neuronales"],
  explicacion: "Comprende cómo los sistemas computacionales simulan procesos cognitivos humanos para reconocer patrones, aprender de la experiencia y tomar decisiones automatizadas.",
  recursoHtml: `<div class="my-3 overflow-hidden rounded-xl border border-purple-200 bg-purple-50/40">
    <img src="assets/visuales/bases-de-datos/red-neuronal-ia.png"
         alt="Diagrama ilustrativo de una red neuronal artificial conectando datos con decisiones"
         class="w-full h-44 object-cover block">
  </div>
  <div class="text-center mt-2">
    <a href="capsulas/bases-de-datos/inteligencia-artificial/fundamentos_ia.html"
       target="_blank" rel="noopener"
       class="inline-block bg-purple-700 hover:bg-purple-800 text-white font-medium text-sm px-5 py-2 rounded-lg transition">
      Abrir cápsula completa
    </a>
  </div>`,
  ejercicioPregunta: "¿Qué subcampo de la IA utiliza redes neuronales con múltiples capas ocultas para aprender representaciones complejas de datos?",
  opciones: [
    "Sistemas Expertos Clásicos",
    "Deep Learning (Aprendizaje Profundo)",
    "Lógica Difusa",
    "Programación Lineal"
  ],
  respuestaCorrecta: 1
};