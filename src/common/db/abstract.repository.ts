import { Model, QueryFilter, QueryOptions, Types } from 'mongoose';
import { IUser } from '../../app/user/model/user.model';


export class AbstractRepository<T>{
    constructor(private readonly model:Model<T>){

    }

    async create(data:T){
        return this.model.create(data);
    }
    
    
    async delete(filter: QueryFilter<T>){
        return this.model.deleteOne(filter)
    }
    
    async update(filter: QueryFilter<T>, newData: Partial<T>, Options?: QueryOptions<T>){
        return this.model.findOneAndUpdate(filter, newData, Options)
    }

    async getOne(filter: QueryFilter<T>) {
    return await this.model.findOne(filter);
}
}