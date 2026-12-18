
export type TokenPricing = {
  input: number;
  output: number;
};

export function calculateTokenCost(
  requests: number,
  inputTokens: number,
  outputTokens: number,
  pricing: TokenPricing
): number {
  const inputCost =
    (requests * inputTokens * pricing.input) / 1_000_000;

  const outputCost =
    (requests * outputTokens * pricing.output) / 1_000_000;

  return inputCost + outputCost;
}

export function calculateOptimization(
  alternativeCost: number,
  inputCost: number,
  cachePercent: number,
  batchPercent: number,
  cacheEnabled: boolean,
  batchEnabled: boolean
) {
  const cacheSavings = cacheEnabled
    ? inputCost * (cachePercent / 100) * 0.5
    : 0;

  const batchSavings = batchEnabled
    ? (alternativeCost - cacheSavings) *
      (batchPercent / 100) * 0.5
    : 0;

  const optimizedCost = Math.max(
    0,
    alternativeCost - cacheSavings - batchSavings
  );

  return {
    cacheSavings,
    batchSavings,
    optimizedCost,
  };
}
