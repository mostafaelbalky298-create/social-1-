import { NextFunction, Request, Response } from "express";
import authService from "../service/auth.service";

class AuthController {

    private authService = authService;

    register = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const user = await this.authService.register(req.body);

            res.status(201).json({
                message: "User created successfully",
                success: true,
                data: user
            });

        } catch (error) {
            next(error);
        }
    };

    login = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const token = await this.authService.login(req.body);

            res.status(200).json({
                message: "User login successfully",
                success: true,
                data:{
                    token
                }
            });

        } catch (error) {
            next(error);
        }
    };

    sendOtp = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            await this.authService.sendOtp(req.body);

            res.status(200).json({
                message: "OTP sent successfully",
                success: true,
            });

        } catch (error) {
            next(error);
        }
    };

    verifyAccount = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            await this.authService.verifyAccount(req.body);

            res.status(200).json({
                message: "Account verified successfully",
                success: true,
            });

        } catch (error) {
            next(error);
        }
    };



}

export default new AuthController();