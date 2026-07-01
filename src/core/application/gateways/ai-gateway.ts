/**
 * AIGateway — abstrai a OpenAI (IA Jurídica + embeddings RAG). Módulo 4.
 *
 * Regra de ouro: a IA NUNCA inventa. A resposta é gerada SOMENTE a partir
 * de trechos da base de conhecimento (RAG). Quando a confiança é baixa ou
 * não há fonte, `shouldEscalate` = true e o caso vai para um advogado.
 */
export interface KnowledgeChunk {
  id: string;
  content: string;
  similarity: number; // 0..1
}

export interface LegalAnswer {
  answer: string;
  sources: KnowledgeChunk[];
  /** true quando a IA não tem fonte confiável e deve transferir para advogado. */
  shouldEscalate: boolean;
}

export interface AIGateway {
  /** Gera o embedding de um texto (para indexar/consultar a base RAG). */
  embed(text: string): Promise<number[]>;

  /**
   * Responde uma pergunta jurídica usando APENAS os trechos fornecidos.
   * Se os trechos forem insuficientes, retorna shouldEscalate = true.
   */
  answerWithContext(params: {
    question: string;
    context: KnowledgeChunk[];
    conversationHistory?: { role: 'user' | 'assistant'; content: string }[];
  }): Promise<LegalAnswer>;
}
