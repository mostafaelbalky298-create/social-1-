import multer, { diskStorage } from "multer";
import crypto from 'node:crypto'
import { AppError } from "../error/error";
// import { allowedFields } from "./file.validation";



function fileUpload(){
    return multer({storage: diskStorage({})})
}

export function uploadSingleFile(fieldName:string) {
  return fileUpload().single(fieldName);
}

export function uploadArrayOfFiles(fieldName:string, maxCount:number) {
  return fileUpload().array(fieldName, maxCount);
}