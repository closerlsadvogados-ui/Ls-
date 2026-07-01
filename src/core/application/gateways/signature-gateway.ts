/**
 * SignatureGateway — abstrai a Clicksign (assinatura eletrônica). Módulo 6.
 */
export interface SignatureSigner {
  name: string;
  email: string;
  documentation?: string; // CPF
}

export interface CreateSignatureRequest {
  documentName: string;
  pdfBase64: string;
  signers: SignatureSigner[];
}

export interface SignatureRequestResult {
  providerDocumentKey: string;
  signUrl: string | null;
}

export interface SignatureWebhookEvent {
  providerDocumentKey: string;
  event: 'signed' | 'cancelled' | 'deadline' | 'unknown';
  signedPdfUrl: string | null;
  raw: unknown;
}

export interface SignatureGateway {
  send(request: CreateSignatureRequest): Promise<SignatureRequestResult>;
  parseWebhook(payload: unknown): SignatureWebhookEvent | null;
}
