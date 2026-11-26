import { model, Schema, Types } from "mongoose";

export interface IPost {
    content: string,
    userId: Types.ObjectId,
    commentsCount: number,
    reactionsCount: number,
    allowsCount: boolean
}



const schema = new Schema<IPost>({
    content :{
        type : String,
        required : true,
        trim : true,
        minlength : 2,
        maxlength : 200
    },
    userId :{
        type : Schema.Types.ObjectId,
        ref: 'user',
        required : true,
        trim : true,
    },
    commentsCount : {
        type: Number,
        default: 0
    },
    reactionsCount : {
        type: Number,
        default: 0
    },
    allowsCount : {
        type: Boolean,
        default: true
    }
})


export const Post = model('post', schema)