import { IcloudProvider } from "../../../common/cloud/cloud.interface";
import { s3CloudProvider } from "../../../common/cloud/init";
import { AppError } from "../../../common/error/error";
import userRepository from "../repository/user.repository";
import * as fs from 'node:fs';

class UserService{
    private readonly cloudProvider : IcloudProvider = s3CloudProvider
    private readonly userRepository = userRepository
    uploadProfilePicture = async(file:Express.Multer.File,userId:string)=>{
        file.buffer = fs.readFileSync(file.path)
        const key = await this.cloudProvider.uploadFile(file, `users/${userId}`)
        await this.userRepository.update({_id:userId},{profilePicture:key})
    }

    deleteProfilePicture =async(userId: string)=>{
        const user = await userRepository.getOne({ _id: userId });

        if (!user?.profilePicture) {
            throw new AppError('Profile Pic not found', 404);
        }

        await this.cloudProvider.deleteFile(user?.profilePicture);
        this.userRepository.update({_id:userId},{profilePicture:''})
    }

    genratePresignUrl = async(file:  Partial<Express.Multer.File>,userId: string) =>{
        return await this.cloudProvider.genratePresignUrl(file as Express.Multer.File,`users/${userId}`);
    }


}

export default new UserService();