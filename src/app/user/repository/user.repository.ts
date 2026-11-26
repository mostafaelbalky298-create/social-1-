import { IUser, User } from "../model/user.model";
import { AbstractRepository } from "../../../common/db/abstract.repository";

class UserRepository extends AbstractRepository<IUser>{
    constructor(){
        super(User);
    }

    async findByEmail(email: string) {
        return User.findOne({ email:email });
    }

    

}


export default new UserRepository();