import { model, Schema } from "mongoose";

export interface IOtp {
    code: string;
    email: string;
    expiresAt: Date;
}

const schema = new Schema<IOtp>({
    code: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    expiresAt: {
        type: Date,
        required: true,
        expires: 0
    }
});

export const Otp = model("otp", schema);