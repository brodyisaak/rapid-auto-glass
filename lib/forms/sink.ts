import "server-only";
import { mkdir, open, readFile } from "node:fs/promises";
import { join } from "node:path";
import type { AppointmentRequest } from "./schema";

export interface SubmissionEnvelope {
  reference: string;
  idempotencyKey: string;
  receivedAt: string;
  request: Omit<AppointmentRequest, "companyWebsite" | "startedAt" | "privacyAccepted">;
}

export interface SubmissionSink {
  accept(envelope: SubmissionEnvelope): Promise<{ accepted: true }>;
}

export class DeliveryUnavailableError extends Error {}

let localWriteQueue: Promise<void> = Promise.resolve();

class LocalDurableSink implements SubmissionSink {
  async accept(envelope: SubmissionEnvelope): Promise<{ accepted: true }> {
    localWriteQueue = localWriteQueue.catch(() => {}).then(async () => {
      const dataDirectory = join(process.cwd(), ".data");
      const dataFile = join(dataDirectory, "submissions.ndjson");
      await mkdir(dataDirectory, { recursive: true, mode: 0o700 });

      const existing = await readFile(dataFile, "utf8").catch((error: NodeJS.ErrnoException) => {
        if (error.code === "ENOENT") return "";
        throw error;
      });
      const duplicate = existing
        .split("\n")
        .filter(Boolean)
        .some((line) => {
          const record = JSON.parse(line) as { idempotencyKey?: string };
          return record.idempotencyKey === envelope.idempotencyKey;
        });
      if (duplicate) return;

      const handle = await open(dataFile, "a", 0o600);
      try {
        await handle.write(`${JSON.stringify(envelope)}\n`);
        await handle.sync();
      } finally {
        await handle.close();
      }
    });
    await localWriteQueue;
    return { accepted: true };
  }
}

class WebhookSink implements SubmissionSink {
  constructor(private readonly url: string, private readonly token: string) {}

  async accept(envelope: SubmissionEnvelope): Promise<{ accepted: true }> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8_000);
    try {
      const response = await fetch(this.url, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${this.token}`,
          "idempotency-key": envelope.idempotencyKey,
        },
        body: JSON.stringify(envelope),
        signal: controller.signal,
        cache: "no-store",
      });
      if (!response.ok) throw new DeliveryUnavailableError("delivery_unavailable");
      const body = await response.json().catch(() => null) as { accepted?: boolean } | null;
      if (body?.accepted !== true) throw new DeliveryUnavailableError("delivery_not_confirmed");
      return { accepted: true };
    } finally {
      clearTimeout(timeout);
    }
  }
}

export function getSubmissionSink(): SubmissionSink {
  const url = process.env.SUBMISSION_WEBHOOK_URL;
  const token = process.env.SUBMISSION_WEBHOOK_TOKEN;
  if (url && token) return new WebhookSink(url, token);
  if (!process.env.VERCEL) return new LocalDurableSink();
  throw new DeliveryUnavailableError("submission_sink_not_configured");
}
