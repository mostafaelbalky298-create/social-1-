import { Router } from "express";
import { authRouter } from "./app/auth/auth.route";
import { commentRouter } from "./app/comment/comment.route";
import { postRouter } from "./app/post/post.route";
import { userRouter } from "./app/user/user.route";

export const router = Router();

router.use('/auth',authRouter)
router.use('/posts',postRouter)
router.use('/user', userRouter)
router.use('/comment',commentRouter)