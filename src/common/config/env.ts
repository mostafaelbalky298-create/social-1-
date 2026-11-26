import {config} from 'dotenv';

config()

export const env = {
    db: {
        url: process.env.DB_URL as string
    },
    mailjet: {
        apiKey: process.env.MAILJET_API_KEY as string,
        apiSecret: process.env.MAILJET_API_SECRET as string,
        fromEmail: process.env.MAILJET_FROM_EMAIL as string,
        fromName: process.env.MAILJET_FROM_NAME as string
    },
    redis: {
    host: process.env.REDIS_HOST as string,
    port: Number(process.env.REDIS_PORT),
    password: process.env.REDIS_PASSWORD as string,
    },
    jwt: {
    secret: process.env.JWT_SECRET as string,
    },
};