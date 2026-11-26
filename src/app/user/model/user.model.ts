import { model, Schema, Types } from "mongoose";

export interface IUser {
    _id: Types.ObjectId;
    userName : string,
    email : string,
    password : string,
    provider : Provider,
    gender : Gender,
    isVerified: boolean;
    profilePicture: string
}

export enum Provider {
    LOCAL=0,
    GOOGLE=1,
    FACEBOOK=2
}

export enum Gender {
    MALE = 0,
    FEMALE = 1
}

const schema = new Schema<IUser>({
    userName :{
        type : String,
        required : true,
        trim : true,
        minlength : 2,
        maxlength : 20
    },
    email :{
        type : String,
        required : true,
        trim : true,
        minlength : 2,
        lowercase : true 
    },
    password : {
        type : String,
        required : function() {
        return this.provider === Provider.LOCAL},
        trim : true,
    },
    provider : {
        type :Number,
        default : Provider.LOCAL,
        enum : Provider
    },
    gender : {
        type :Number,
        default : Gender.MALE,
        enum : Gender
    },
    profilePicture:String
})


export const User = model('user', schema)