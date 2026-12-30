import { Redis } from "ioredis";
import ENV from "./env.js";
const redis = new Redis(ENV.REDIS_URI);
redis.once("connect", () => {
  console.log("Redis connected successfully");
});

redis.on("error", (error) => {
  console.error("Error connecting to Redis:", error);
  process.exit(1); // Exit the process with an error code
});

export default redis;
