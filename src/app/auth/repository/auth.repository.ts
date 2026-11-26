import { IOtp, Otp } from "../model/otp.model";
import { AbstractRepository } from "../../../common/db/abstract.repository";

class OtpRepository extends AbstractRepository<IOtp> {
    constructor() {
        super(Otp);
    }

    getOtpByEmail = async (email:string) => {
    return await Otp.findOne({
        email:email
    })
}


deleteOtp = async (email:string) => {
    return await Otp.deleteMany({
        email:email
    })
}
}

export default new OtpRepository();