import { Types } from "mongoose";
import { AppError } from "../../../common/error/error";
import postRepository from "../../post/repository/post.repository";
import commentRepository from "../repository/comment.repository";

class CommentService {
    private readonly commentRepository = commentRepository;
    private readonly postRepository = postRepository;

    createComment = async (postId: unknown, content: unknown, userId: unknown) => {
        const validPostId = this.validateId(postId, "post");
        const validUserId = this.validateUserId(userId);
        const validatedContent = this.validateContent(content);
        const post = await this.postRepository.getOne({ _id: validPostId });

        if (!post) {
            throw new AppError("Post not found", 404);
        }

        return this.commentRepository.create({
            content: validatedContent,
            postId: new Types.ObjectId(validPostId),
            userId: validUserId
        });
    };

    updateComment = async (commentId: unknown, content: unknown, userId: unknown) => {
        const validCommentId = this.validateId(commentId, "comment");
        const validUserId = this.validateUserId(userId);
        const validatedContent = this.validateContent(content);
        const comment = await this.commentRepository.update(
            { _id: validCommentId, userId: validUserId },
            { content: validatedContent },
            { new: true, runValidators: true }
        );

        if (!comment) {
            throw new AppError("Comment not found", 404);
        }

        return comment;
    };

    deleteComment = async (commentId: unknown, userId: unknown) => {
        const validCommentId = this.validateId(commentId, "comment");
        const validUserId = this.validateUserId(userId);
        const result = await this.commentRepository.delete({
            _id: validCommentId,
            userId: validUserId
        });

        if (result.deletedCount === 0) {
            throw new AppError("Comment not found", 404);
        }
    };

    private validateId(id: unknown, resource: "post" | "comment"): string {
        if (typeof id !== "string" || !Types.ObjectId.isValid(id)) {
            throw new AppError(`Invalid ${resource} ID`, 400);
        }

        return id;
    }

    private validateUserId(userId: unknown): Types.ObjectId {
        if (!(userId instanceof Types.ObjectId)) {
            throw new AppError("Unauthorized", 401);
        }

        return userId;
    }

    private validateContent(content: unknown): string {
        if (typeof content !== "string") {
            throw new AppError("Comment content must be a string", 400);
        }

        const trimmedContent = content.trim();
        if (trimmedContent.length < 2 || trimmedContent.length > 200) {
            throw new AppError("Comment content must be between 2 and 200 characters", 400);
        }

        return trimmedContent;
    }
}

export default new CommentService();