import { NextFunction, Request, Response } from "express";
import userService from "../service/user.service";

class UserController{
    private readonly userService = userService
    uploadProfilePicture =async(req: Request, res: Response, next:NextFunction)=>{
        try{
            await this.userService.uploadProfilePicture(req.file as Express.Multer.File, req.user?._id.toString() as string)
            res.status(200).json({
                message: "profile picture uploaded",
                success: true,
            });
        }catch(error){
            next(error)
        };
    }

    deleteProfilePicture =async(req: Request, res: Response, next:NextFunction)=>{
        try{
            await this.userService.deleteProfilePicture(req.user?._id.toString() as string)
            res.status(200).json({
                message: "profile picture deleted",
                success: true,
            });
        }catch(error){
            next(error)
        };
    }

        genratePresignUrl = async (req: Request, res: Response, next: NextFunction) => {
            try {
                const { fileName, contentType } = req.body;
                const url = this.userService.genratePresignUrl({mimetype: contentType,originalname: fileName}, req.user?._id.toString() as string); 

                res.status(200).json({
                    message: "OK",
                    success: true,
                    data: url});
            } catch (error) {
                next(error);
            }
        }
    
}


export default new UserController()