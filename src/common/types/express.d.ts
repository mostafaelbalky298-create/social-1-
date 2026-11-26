import { JwtPayload } from "jsonwebtoken";
import { IUser } from "../../app/user/model/user.model";

declare global {
    namespace Express {
        interface Request {
            user?: IUser;
        }
    }
}

export {};