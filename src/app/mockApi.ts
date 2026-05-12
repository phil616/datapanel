import type { ApiEnvelope } from "../types/observability";

export async function mockRequest<T>(data: T, durationMs = 14): Promise<ApiEnvelope<T>> {
  await new Promise((resolve) => window.setTimeout(resolve, durationMs));

  return {
    data,
    requestId: `req_${crypto.randomUUID().slice(0, 8)}`,
    traceId: `trc_${crypto.randomUUID().slice(0, 8)}`,
    durationMs,
  };
}
