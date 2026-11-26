import Redis from "ioredis";
import { env } from "../config/env";

interface IRedisConfig {
    host: string;
    port: number;
    password: string;
}

export class RedisCacheProvider {
    private client: Redis;

    constructor(config: IRedisConfig) {
        this.client = new Redis({
            host: config.host,
            port: config.port,
            password: config.password,
            lazyConnect: true,
            maxRetriesPerRequest: 3
        });

        this.client.on("error", (err) => {
            console.log("Redis server error:", err.message);
        });

        this.client.connect().catch((err) => {
            console.log("Failed to connect to Redis:", err.message);
        });
    }

    async set(key: string, value: string, ttl: number) {
        return this.client.set(key, value, "EX", ttl);
    }

    async get(key: string) {
        return this.client.get(key);
    }

    async del(key: string) {
        return this.client.del(key);
    }
}

const redisProvider = new RedisCacheProvider(env.redis);

export default redisProvider;


