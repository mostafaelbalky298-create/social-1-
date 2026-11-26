import { NextFunction, Request, Response } from "express";
import postService from "../service/post.service";

class PostController {
    private readonly postService = postService;

    createPost = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const post = await this.postService.createPost(req.body?.content, req.user?._id);
            res.status(201).json({
                message: "post created",
                success: true,
                data: post
            });
        } catch (error) {
            next(error);
        }
    };

    updatePost = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const post = await this.postService.updatePost(req.params.postId, req.body?.content, req.user?._id);
            res.status(200).json({
                message: "post updated",
                success: true,
                data: post
            });
        } catch (error) {
            next(error);
        }
    };

    deletePost = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            await this.postService.deletePost(req.params.postId, req.user?._id);
            res.status(200).json({
                message: "post deleted",
                success: true
            });
        } catch (error) {
            next(error);
        }
    };
}

export default new PostController();