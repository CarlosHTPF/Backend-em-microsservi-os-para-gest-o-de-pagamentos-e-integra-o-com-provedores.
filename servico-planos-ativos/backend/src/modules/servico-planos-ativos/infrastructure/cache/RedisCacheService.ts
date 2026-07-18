import { redisClient } from './redisClient';

export class RedisCacheService {

  async get(
    key: string
  ): Promise<string | null> {

    return redisClient.get(key);
  }

  async set(
    key: string,
    value: string,
    ttl: number
  ): Promise<void> {

    await redisClient.set(
      key,
      value,
      {
        EX: ttl
      }
    );
  }

  async del(
    key: string
  ): Promise<void> {

    await redisClient.del(key);
  }
}