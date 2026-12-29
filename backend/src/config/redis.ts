
import { createClient } from "redis";

const redisUrl = process.env.REDIS_URL || "redis://default:HK3TyrSsVunauUwzW7iJHcHF6nwvG4nH@turbofresh-carob-fun-25797.db.redis.io:12639";

export const redis = createClient({
  url: redisUrl,
});

redis.on("error", (error) => {
  console.error("Redis Client Error:", error);
});

export async function connectRedis() {
  if (!redis.isOpen) {
    await redis.connect();
  }

  console.log("Redis connected successfully");
}
