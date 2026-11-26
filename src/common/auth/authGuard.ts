import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../error/error";
import { NextFunction, Request, Response } from "express";
import { IUser } from "../../app/user/model/user.model";
import { Types } from "mongoose";


export function authGuard(
    req: Request,
    res: Response,
    next: NextFunction
): void {
    try {
        const authorization = req.headers.authorization;
        const bearerToken = authorization?.startsWith("Bearer ")
            ? authorization.slice("Bearer ".length)
            : undefined;
        const token = req.cookies?.access_token ?? bearerToken;

        if (!token) {
            throw new AppError("No token provided", 403);
        }

        const decoded = jwt.verify(token, env.jwt.secret);

        if (typeof decoded === "string") {
            throw new AppError("Invalid token", 401);
        }

        const userId = decoded._id ?? decoded.id;
        if (typeof userId !== "string" || !Types.ObjectId.isValid(userId)) {
            throw new AppError("Invalid token", 401);
        }

        req.user = {
            ...decoded,
            _id: new Types.ObjectId(userId)
        } as IUser;

        next();

    } catch (error) {
        next(error);
    }
}