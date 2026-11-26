import { Types } from "mongoose";
import { AppError } from "../../../common/error/error";
import postRepository from "../repository/post.repository";

class PostService {
    private readonly postRepository = postRepository;

    createPost = async (content: unknown, userId: unknown) => {
        const validUserId = this.validateUserId(userId);
        const validatedContent = this.validateContent(content);

        return this.postRepository.create({
            content: validatedContent,
            userId: validUserId,
            commentsCount: 0,
            reactionsCount: 0,
            allowsCount: true
        });
    };

    updatePost = async (postId: unknown, content: unknown, userId: unknown) => {
        const validPostId = this.validatePostId(postId);
        const validUserId = this.validateUserId(userId);
        const validatedContent = this.validateContent(content);
        const post = await this.postRepository.update(
            { _id: validPostId, userId: validUserId },
            { content: validatedContent },
            { new: true, runValidators: true }
        );

        if (!post) {
            throw new AppError("Post not found", 404);
        }

        return post;
    };

    deletePost = async (postId: unknown, userId: unknown) => {
        const validPostId = this.validatePostId(postId);
        const validUserId = this.validateUserId(userId);
        const result = await this.postRepository.delete({ _id: validPostId, userId: validUserId });

        if (result.deletedCount === 0) {
            throw new AppError("Post not found", 404);
        }
    };

    private validateContent(content: unknown): string {
        if (typeof content !== "string") {
            throw new AppError("Post content must be a string", 400);
        }

        const trimmedContent = content.trim();
        if (trimmedContent.length < 2 || trimmedContent.length > 200) {
            throw new AppError("Post content must be between 2 and 200 characters", 400);
        }

        return trimmedContent;
    }

    private validatePostId(postId: unknown): string {
        if (typeof postId !== "string" || !Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid post ID", 400);
        }

        return postId;
    }

    private validateUserId(userId: unknown): Types.ObjectId {
        if (!(userId instanceof Types.ObjectId)) {
            throw new AppError("Unauthorized", 401);
        }

        return userId;
    }
}

export default new PostService();