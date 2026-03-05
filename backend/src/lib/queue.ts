import { Queue, Worker } from "bullmq";
import IORedis from "ioredis";

const redisHost = process.env.REDIS_HOST;
const redisPort = process.env.REDIS_PORT
  ? Number(process.env.REDIS_PORT)
  : 6379;

const connection = redisHost
  ? new IORedis({
      host: redisHost,
      port: redisPort,
    })
  : null;

export const queue = connection
  ? new Queue("entity-events", { connection })
  : null;

export const startWorker = () => {
  if (!connection) {
    console.warn("Redis not configured, skipping worker startup.");
    return null;
  }

  const worker = new Worker(
    "entity-events",
    async (job) => {
      console.log("[BullMQ] job received", job.name, job.data);
    },
    { connection }
  );

  worker.on("failed", (job, err) => {
    console.warn("[BullMQ] job failed", job?.id, err?.message ?? err);
  });

  return worker;
};
