import { env } from '../config/env';
import { S3CloudProvider } from './s3.cloud';
export const s3CloudProvider = new S3CloudProvider({
    region:,
    accessKeyId:,
    secretAccessKey:,
    bucketName:
})