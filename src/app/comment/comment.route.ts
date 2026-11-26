import { Router } from "express";
import { authGuard } from "../../common/auth/authGuard";
import commentController from "./controller/comment.controller";

export const commentRouter = Router();

commentRouter.post("/:postId", authGuard, commentController.createComment);
commentRouter.patch("/:commentId", authGuard, commentController.updateComment);
commentRouter.delete("/:commentId", authGuard, commentController.deleteComment);