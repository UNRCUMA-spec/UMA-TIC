export default {
  orden: 1,
  titulo: "IA Generativa, Modelos de Lenguaje (LLMs) y Prompt Engineering",
  area: "Datos, sistemas de información e inteligencia artificial",
  subtema: "IA Generativa y LLMs",
  duracion: "12 minutos",
  nivel: "Intermedio",
  formato: "Lectura breve con apoyo visual y quiz",
  mostrarPortadaCatalogo: true,
  imagenPortada: "assets/visuales/bases-de-datos/ia-generativa-llms.png",
  imagenAlt: "Portada UMA-TIC: IA Generativa, LLMs y Prompt Engineering",
  urlAbrir: "capsulas/bases-de-datos/ia-generativa-llms/ia_generativa_llms.html",
  tags: [
    "IA Generativa",
    "LLMs",
    "Transformer",
    "Tokens",
    "RAG",
    "Prompt Engineering",
    "Few-Shot",
    "Temperatura",
    "Alucinaciones"
  ],
  explicacion: "Comprende cómo funcionan los Transformers, los tokens, la ventana de contexto, las alucinaciones y la arquitectura RAG para diseñar instrucciones claras, verificables y responsables.",
  objetivoAprendizaje: "Identificar los componentes clave de los LLMs (tokens, ventana de contexto, temperatura y alucinaciones), comparar técnicas de prompting y RAG, y verificar respuestas generadas.",
  fundamentos: {
    conceptos: [
      { id: "tokens", titulo: "Tokenización y Ventana de Contexto", descripcion: "El texto se divide en tokens; la ventana de contexto es el límite máximo de tokens procesados en una interacción." },
      { id: "temperatura", titulo: "Temperatura y Aleatoriedad", descripcion: "Valores bajos (0.0–0.2) favorecen respuestas deterministas; valores altos aumentan la diversidad." },
      { id: "rag", titulo: "RAG (Retrieval-Augmented Generation)", descripcion: "Recupera documentos confiables antes de responder para anclar la salida y reducir alucinaciones." },
      { id: "prompting", titulo: "Prompt Engineering", descripcion: "Estructurar rol, tarea, contexto, restricciones, formato de salida y ejemplos (few-shot)." }
    ],
    tablaTecnicas: [
      { tecnica: "Zero-Shot Prompting", accion: "Instrucción directa sin ejemplos previos", costo: "Muy baja", uso: "Resúmenes simples, traducción y clasificación básica" },
      { tecnica: "Few-Shot Prompting", accion: "Incluye 2–5 ejemplos de entrada/salida esperada", costo: "Baja", uso: "Formatos estrictos (JSON, tablas, tono institucional)" },
      { tecnica: "RAG", accion: "Recupera información externa actualizada antes de responder", costo: "Media", uso: "Manuales internos, reglamentos y soporte con citas" }
    ]
  },
  ejemplosReales: [
    { sector: "EDUCACIÓN", titulo: "Asistente de estudio basado en el temario oficial (RAG)" },
    { sector: "DESARROLLO DE SOFTWARE", titulo: "Generación asistida de pruebas unitarias y documentación" },
    { sector: "ATENCIÓN AL CLIENTE", titulo: "Síntesis automática de historiales largos de soporte" },
    { sector: "SECTOR SALUD", titulo: "Estructuración de notas clínicas dictadas por voz" },
    { sector: "LEGAL Y CUMPLIMIENTO", titulo: "Comparación de cláusulas y fechas en contratos" }
  ],
  simuladorPrompts: {
    vago: {
      titulo: "Nivel 1: Instrucción ambigua (Sin rol, contexto ni formato)",
      riesgoAlucinacion: "Medio-Alto",
      precisionFormato: "Baja"
    },
    estructurado: {
      titulo: "Nivel 2: Prompt estructurado (Rol + Tarea + Restricciones + Formato)",
      riesgoAlucinacion: "Bajo-Medio",
      precisionFormato: "Alta"
    },
    rag: {
      titulo: "Nivel 3: Prompt anclado con RAG (Contexto documental + Citas)",
      riesgoAlucinacion: "Reducido, pero no eliminado",
      trazabilidad: "Alta"
    }
  },
  referenciasApa7: [
    "Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., ... & Kiela, D. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. Advances in Neural Information Processing Systems, 33, 9459–9474.",
    "Russell, S., & Norvig, P. (2020). Artificial intelligence: A modern approach (4.ª ed.). Pearson.",
    "Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, Ł., & Polosukhin, I. (2017). Attention is all you need. Advances in Neural Information Processing Systems, 30, 5998–6008."
  ],
  recursoHtml: `<div class="my-3 overflow-hidden rounded-xl border border-violet-200 bg-violet-50/40">
    <img src="assets/visuales/bases-de-datos/ia-generativa-llms.png"
         alt="Portada UMA-TIC: IA Generativa, LLMs y Prompt Engineering"
         class="w-full h-44 object-cover block">
  </div>
  <div class="text-center mt-2">
    <a href="capsulas/bases-de-datos/ia-generativa-llms/ia_generativa_llms.html"
       target="_blank" rel="noopener"
       class="inline-block bg-violet-700 hover:bg-violet-800 text-white font-medium text-sm px-5 py-2 rounded-lg transition">
      Abrir cápsula completa
    </a>
  </div>`,
  ejercicioPregunta: "¿Cuál es la ventaja principal de combinar un LLM con una arquitectura RAG?",
  opciones: [
    "Elimina la necesidad de revisar el prompt o validar fuentes.",
    "Ancla las respuestas en documentos actualizados y verificables, reduciendo alucinaciones.",
    "Reemplaza la tokenización por compresión ZIP sin pérdida.",
    "Garantiza temperatura 1.0 en cualquier consulta."
  ],
  respuestaCorrecta: 1
};