import { createHash, randomBytes } from "node:crypto";
import { Redis } from "@upstash/redis";
import {
  encodeStatelessInquiry,
  parseInquiryPayload,
  type InquiryPayload,
  type StoredInquiry,
} from "./inquire-schema";

export const QUOTE_TTL_SECONDS = 30 * 24 * 60 * 60;

function getRedisClient(): Redis | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

function redisKey(token: string): string {
  return `advocata:quote:${createHash("sha256").update(token).digest("hex")}`;
}

export async function saveInquiryForQuote(
  inquiry: InquiryPayload,
  baseUrl: string
): Promise<{ mode: "redis" | "stateless"; quoteUrl: string; token?: string }> {
  const stored: StoredInquiry = {
    inquiry,
    createdAt: new Date().toISOString(),
  };

  const cleanBase = baseUrl.replace(/\/+$/, "");
  const redis = getRedisClient();

  if (redis) {
    try {
      const token = randomBytes(32).toString("hex");
      await redis.set(redisKey(token), stored, { ex: QUOTE_TTL_SECONDS });
      return {
        mode: "redis",
        token,
        quoteUrl: `${cleanBase}/admin/quote#t=${token}`,
      };
    } catch (error) {
      console.error("inquire: Redis store failed, falling back to stateless link", error);
    }
  }

  const encoded = encodeStatelessInquiry(stored);
  return {
    mode: "stateless",
    quoteUrl: `${cleanBase}/admin/quote#d=${encoded}`,
  };
}

export async function loadInquiryByToken(token: unknown): Promise<StoredInquiry | null> {
  if (typeof token !== "string" || !/^[a-f0-9]{64}$/.test(token)) {
    return null;
  }

  const redis = getRedisClient();
  if (!redis) return null;

  try {
    const raw = await redis.get<StoredInquiry>(redisKey(token));
    if (!raw || typeof raw !== "object") return null;
    const parsed = parseInquiryPayload(raw.inquiry);
    if (!parsed.ok || parsed.honeypotTriggered) return null;
    return {
      inquiry: parsed.data,
      createdAt: typeof raw.createdAt === "string" ? raw.createdAt : new Date().toISOString(),
    };
  } catch (error) {
    console.error("inquire: Redis load failed", error);
    return null;
  }
}
