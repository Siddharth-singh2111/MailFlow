import { ConnectionOptions } from "bullmq";

// 1. Get the URL (Cloud or Local)
const redisUrl = process.env.REDIS_URL || "redis://127.0.0.1:6379";

// 2. Parse the URL into the pieces BullMQ needs
const url = new URL(redisUrl);

// 3. Export the Configuration Object (Not the connection itself)
export const redisConnection: ConnectionOptions = {
  host: url.hostname,
  port: Number(url.port),
  password: url.password || undefined,
  username: url.username || undefined,
  // 4. Important: Enable TLS if using Render's secure 'rediss://' protocol
  tls: url.protocol === "rediss:" ? { rejectUnauthorized: false } : undefined,
  maxRetriesPerRequest: null,
};

console.log(`🔌 Redis Configured for: ${url.hostname}`);