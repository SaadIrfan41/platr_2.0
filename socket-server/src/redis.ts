import Redis from "ioredis";
import dotenv from "dotenv";

dotenv.config();

const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379";

// Main Redis client for adapter
export const redisClient = new Redis(REDIS_URL);

// Sub client for adapter
export const redisSubClient = new Redis(REDIS_URL);

// General pub/sub client for custom events (like driver GPS)
export const redisPubClient = new Redis(REDIS_URL);

redisClient.on("error", (err) => console.error("Redis Client Error", err));
redisSubClient.on("error", (err) => console.error("Redis SubClient Error", err));
redisPubClient.on("error", (err) => console.error("Redis PubClient Error", err));
