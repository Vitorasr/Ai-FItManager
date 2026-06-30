export class ProviderError extends Error {
  constructor(message: string, public readonly causeCode = "AI_PROVIDER_ERROR") {
    super(message);
    this.name = "ProviderError";
  }
}

