import { NextFunction, Request, Response } from "express";
import commentService from "../service/comment.service";

class CommentController {
    private readonly commentService = commentService;

    createComment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const comment = await this.commentService.createComment(
                req.params.postId,
                req.body?.content,
                req.user?._id
            );
            res.status(201).json({
                message: "comment created",
                success: true,
                data: comment
            });
        } catch (error) {
            next(error);
        }
    };

    updateComment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const comment = await this.commentService.updateComment(
                req.params.commentId,
                req.body?.content,
                req.user?._id
            );
            res.status(200).json({
                message: "comment updated",
                success: true,
                data: comment
            });
        } catch (error) {
            next(error);
        }
    };

    deleteComment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            await this.commentService.deleteComment(req.params.commentId, req.user?._id);
            res.status(200).json({
                message: "comment deleted",
                success: true
            });
        } catch (error) {
            next(error);
        }
    };
}

export default new CommentController();