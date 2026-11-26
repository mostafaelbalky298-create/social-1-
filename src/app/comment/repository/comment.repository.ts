import { AbstractRepository } from "../../../common/db/abstract.repository";
import { Comment, IComment } from "../model/comment.model";

class CommentRepository extends AbstractRepository<IComment> {
    constructor() {
        super(Comment);
    }
}

export default new CommentRepository();