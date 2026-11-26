import { model, Schema, Types } from "mongoose";

export interface IComment {
    content: string;
    userId: Types.ObjectId;
    postId: Types.ObjectId;
}

const schema = new Schema<IComment>({
    content: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 200
    },
    userId: {
        type: Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    postId: {
        type: Schema.Types.ObjectId,
        ref: "post",
        required: true
    }
});

export const Comment = model("comment", schema);