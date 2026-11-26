import { IPost, Post } from './../model/post.model';
import { AbstractRepository } from "../../../common/db/abstract.repository";

class PostRepository extends AbstractRepository<IPost>{
    constructor(){
        super(Post);
    }

}


export default new PostRepository();