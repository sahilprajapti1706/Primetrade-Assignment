const { createClient } = require('redis');
require('dotenv').config();

const redisClient = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379',
    socket: {
        reconnectStrategy: (retries) => {
            if (retries > 10) return new Error('Max retries reached');
            return Math.min(retries * 50, 500);
        }
    }
});

redisClient.on('connect', () => console.log('Redis Client Connecting...'));
redisClient.on('ready', () => console.log('Redis Client Ready'));
redisClient.on('error', (err) => console.log('Redis Client Error:', err.message));
redisClient.on('end', () => console.log('Redis Client Disconnected'));

const connectRedis = async () => {
    try {
        if (!redisClient.isOpen) {
            await redisClient.connect();
            console.log('Successfully connected to Redis');
        }
    } catch (error) {
        console.error('Initial Redis Connection Failed:', error.message);
    }
};

module.exports = { redisClient, connectRedis };
