export default {
  titulo: "Visión por Computadora: CNN, Detección, Segmentación y Sesgo Algorítmico",
  area: "Datos, sistemas de información e inteligencia artificial",
  subtema: "Procesamiento Visual, Arquitecturas Convolucionales y Mitigación de Sesgos",
  duracion: "18 minutos",
  nivel: "Intermedio - Avanzado",
  formato: "Lectura ampliada, simulador, 6 dinámicas y quiz de 6 preguntas",
  mostrarPortadaCatalogo: true,
  imagenPortada: "assets/visuales/bases-de-datos/vision-computadora.png",
  imagenAlt: "Portada UMA-TIC: Visión por Computadora, CNN y Sesgo Algorítmico",
  urlAbrir: "capsulas/bases-de-datos/ia_vision_por_computadora/vision_por_computadora_cnn_y_sesgo.html",
  tags: [
    "Inteligencia Artificial",
    "Visión por Computadora",
    "CNN",
    "Detección de Objetos",
    "Segmentación",
    "Data Augmentation",
    "Sesgo Algorítmico",
    "Transfer Learning"
  ],
  explicacion: "Explica cómo las redes neuronales convolucionales extraen características visuales, la diferencia entre clasificación, detección y segmentación, y los riesgos de sesgo por iluminación, cámara o muestreo.",
  objetivoAprendizaje: "Distinguir tareas de visión por computadora, aplicar aumento de datos (data augmentation) sin alterar etiquetas y auditar sesgos en conjuntos de imágenes.",
  fundamentos: {
    tareas: ["Clasificación", "Detección de objetos (Bounding Boxes)", "Segmentación semántica e instancias"],
    controles: ["Transfer Learning", "Data Augmentation consciente del dominio", "Evaluación por subgrupos"]
  },
  referenciasApa7: [
    "Goodfellow, I., Bengio, Y., & Courville, A. (2016). Deep learning. MIT Press.",
    "Szeliski, R. (2022). Computer vision: Algorithms and applications (2.ª ed.). Springer.",
    "Buolamwini, J., & Gebru, T. (2018). Gender shades: Intersectional accuracy disparities in commercial gender classification. Proceedings of Machine Learning Research, 81, 77–91."
  ],
  recursoHtml: `<div class="my-3 overflow-hidden rounded-xl border border-[#6B1D3A]/30 bg-rose-50/40">
    <img src="assets/visuales/bases-de-datos/vision-computadora.png"
         alt="Portada UMA-TIC: Visión por Computadora, CNN y Sesgo Algorítmico"
         class="w-full h-44 object-cover block">
  </div>
  <div class="text-center mt-2">
    <a href="capsulas/bases-de-datos/ia_vision_por_computadora/vision_por_computadora_cnn_y_sesgo.html"
       target="_blank" rel="noopener"
       class="inline-block bg-[#6B1D3A] hover:bg-[#4A1227] text-white font-medium text-sm px-5 py-2 rounded-lg transition">
      Abrir cápsula completa
    </a>
  </div>`,
  ejercicioPregunta: "¿Qué tarea de visión por computadora identifica cada objeto con su contorno exacto a nivel de píxel?",
  opciones: [
    "Segmentación (semántica o de instancias).",
    "Compresión ZIP.",
    "Ordenamiento SQL.",
    "Traducción léxica."
  ],
  respuestaCorrecta: 0
};