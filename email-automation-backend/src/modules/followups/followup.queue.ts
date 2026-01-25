import { Queue } from "bullmq";
import { redisConnection } from "../../config/redis";

export const followUpQueue = new Queue("follow-ups", {
  connection: redisConnection, // BullMQ accepts the IORedis instance here
});