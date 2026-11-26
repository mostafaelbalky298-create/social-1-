import { IcloudProvider } from "./cloud.interface";
import { DeleteObjectCommand, GetObjectAclCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

interface S3Config{
    region:string,
    accessKeyId:string,
    secretAccessKey:string,
    bucketName:string
}

export class S3CloudProvider implements IcloudProvider {
    private client:S3Client;
    private readonly bucketName:string;
    constructor(config:S3Config){
        this.client = new S3Client({
            region:config.region,
            credentials:{
                accessKeyId:config.accessKeyId,
                secretAccessKey:config.secretAccessKey
            }
        })
        this.bucketName = config.bucketName 
    }

    public async uploadFile(file: Express.Multer.File, path: string): Promise<string> {
        const command = new PutObjectCommand({
            Bucket:this.bucketName,
            Body:file.buffer,
            ContentType:file.mimetype,
            Key:`${path}/${new Date().toISOString}${file.originalname}`
        })
        this.client.send(command)
        return command.input.Key as string
    }

    public async deleteFile(key: string): Promise<void> {
        const command = new DeleteObjectCommand({
            Bucket:this.bucketName,
            Key:key
        })
        this.client.send(command)
    }
    public getFile(key: string): Promise<Buffer> {
        const command = new GetObjectAclCommand({
            Bucket:this.bucketName,
            Key:key
        })
        this.client.send(command)
    }

    public async genratePresignUrl(file: Express.Multer.File, path: string): Promise<string> {
        const command = new PutObjectCommand({
            Bucket:this.bucketName,
            ContentType:file.mimetype,
            Key:`${path}/${file.originalname}`
        })
        return await getSignedUrl(this.client, command, {expiresIn: 3600});
    } 
}
    