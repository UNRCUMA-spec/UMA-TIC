export default {
  titulo: "IA Aplicada: RAG, Agentes, Guardrails y Evaluación (LLMOps)",
  area: "Datos, sistemas de información e inteligencia artificial",
  subtema: "Arquitectura RAG, Agentes, Seguridad y Evaluación de LLMs",
  duracion: "18 minutos",
  nivel: "Intermedio - Avanzado",
  formato: "Lectura ampliada, simulador, 6 dinámicas y quiz de 6 preguntas",
  mostrarPortadaCatalogo: true,
  imagenPortada: "assets/visuales/bases-de-datos/rag-agentes.PNG",
  imagenAlt: "Portada UMA-TIC: IA Aplicada, RAG, Agentes y Guardrails",
  urlAbrir: "capsulas/bases-de-datos/rag_agentes_y_guardrails/rag_agentes_guardrails.html",
  tags: [
    "Inteligencia Artificial",
    "RAG",
    "Agentes",
    "Guardrails",
    "LLMOps",
    "Prompt Injection",
    "Evaluación",
    "Embeddings",
    "Trazabilidad"
  ],
  explicacion: "Profundiza en cómo llevar modelos de lenguaje a entornos confiables mediante recuperación aumentada (RAG), diseño de agentes con herramientas acotadas, filtros de entrada/salida (guardrails) y métricas de evaluación.",
  objetivoAprendizaje: "Diagnosticar fallos comunes en sistemas con LLM, diferenciar fine-tuning de RAG, diseñar flujos de evaluación continua y aplicar controles contra inyección de prompts.",
  fundamentos: {
    componentes: ["Chunking y Embeddings", "Recuperación (Vector/Híbrida)", "Reranking y Citación", "Guardrails y Observabilidad"],
    metricas: ["Faithfulness / Groundedness", "Context Precision", "Latencia P95", "Tasa de rechazo seguro"]
  },
  referenciasApa7: [
    "Jurafsky, D., & Martin, J. H. (2024). Speech and language processing (3.ª ed. borrador). Stanford University.",
    "Russell, S., & Norvig, P. (2020). Artificial intelligence: A modern approach (4.ª ed.). Pearson.",
    "NIST. (2023). Artificial intelligence risk management framework (AI RMF 1.0). U.S. Department of Commerce."
  ],
  recursoHtml: `<div class="my-3 overflow-hidden rounded-xl border border-purple-200 bg-purple-50/40">
    <img src="assets/visuales/bases-de-datos/rag-agentes.PNG"
         alt="Portada UMA-TIC: IA Aplicada, RAG, Agentes y Guardrails"
         class="w-full h-44 object-cover block">
  </div>
  <div class="text-center mt-2">
    <a href="capsulas/bases-de-datos/rag_agentes_y_guardrails/rag_agentes_guardrails.html"
       target="_blank" rel="noopener"
       class="inline-block bg-purple-800 hover:bg-purple-900 text-white font-medium text-sm px-5 py-2 rounded-lg transition">
      Abrir cápsula completa
    </a>
  </div>`,
  ejercicioPregunta: "¿Qué estrategia reduce mejor las alucinaciones en consultas sobre normativas internas sin reentrenar todo el modelo?",
  opciones: [
    "Subir la temperatura al máximo y omitir el contexto.",
    "Implementar RAG con fuentes verificadas, citas obligatorias y umbral de abstención.",
    "Copiar todo el manual en un comentario HTML oculto.",
    "Desactivar los registros de auditoría."
  ],
  respuestaCorrecta: 1
};