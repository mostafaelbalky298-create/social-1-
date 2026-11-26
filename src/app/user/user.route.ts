import { Router } from "express";
import userController from "./controller/user.controller";
import { uploadSingleFile } from "../../common/media/multer";



export const userRouter = Router();

userRouter.post('/upload-profile-picture', uploadSingleFile ,userController.uploadProfilePicture)
userRouter.delete('/delete-profile-picture', userController.deleteProfilePicture)
userRouter.post('/get-presigned-url', userController.genratePresignUrl)