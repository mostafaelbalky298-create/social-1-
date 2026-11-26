import { Request, Response } from "express";
import multer from "multer";

export interface IcloudProvider {
    uploadFile(file: Express.Multer.File, path: string): Promise<string>;
    deleteFile(key:string):Promise<void>;
    getFile(key:string):Promise<Buffer>;
    genratePresignUrl(file: Express.Multer.File, path: string): Promise<string>;
}