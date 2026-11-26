import { Router } from "express";
import { authGuard } from "../../common/auth/authGuard";
import postController from "./controller/post.controller";

export const postRouter = Router();

postRouter.post("/", authGuard, postController.createPost);
postRouter.patch("/:postId", authGuard, postController.updatePost);
postRouter.delete("/:postId", authGuard, postController.deletePost);