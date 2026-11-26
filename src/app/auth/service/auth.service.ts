import  jwt  from 'jsonwebtoken';
import { VerifyAccountDto } from './../dto/dto';
import { LoginDto, RegisterDto, SendOtp } from "../dto/dto";
import userRepository from '../../user/repository/user.repository';
import bcrypt from 'bcrypt'
import crypto from 'crypto'
import authRepository from '../repository/auth.repository'
import  mailjetProvider  from '../../../common/email/mailjet';
import { AppError } from '../../../common/error/error';
import { env } from '../../../common/config/env';

class AuthService{
    // private userRepository: UserRepository = userRepository
    constructor(){

    }

    async register(registerDto: RegisterDto) {
        const userExist = await userRepository.findByEmail(registerDto.email)
        if(userExist) throw new Error("User already exists");
    
        registerDto.password = await bcrypt.hash(registerDto.password, 10)

        const createdUser = await userRepository.create(registerDto)

        const otp =  crypto.randomInt(100000,999999).toString()

    await authRepository.create({
        code:otp,
        email:registerDto.email,
        expiresAt: new Date (Date.now() + 1000 * 60 * 5)
    })

    await mailjetProvider.sendMail(
        registerDto.email,
        "verification code",
        `<h1> your verification code is ${otp}</h1>`
    )
    return createdUser;
    }

    async login(loginDto:LoginDto){
        const user = await userRepository.findByEmail(loginDto.email)
    if(!user) throw new AppError("User already exists", 404);

    if(user.isVerified === false) throw new AppError("you are not Verified", 403);

    const match = await bcrypt.compare(loginDto.password, user.password)
    if(!match) throw new AppError("invalid password", 401);

    const token = jwt.sign({id:user._id, email:user.email, name:user.userName},
        env.jwt.secret,
        { expiresIn: "1h" })

    return token;
    }

    async sendOtp(sendOtp:SendOtp){
        const user = await userRepository.findByEmail(sendOtp.email)
    if(!user) throw new AppError("user already exist", 404);

    await authRepository.deleteOtp(sendOtp.email);

    const otp =  crypto.randomInt(100000,999999).toString()
    await authRepository.create({
        email: sendOtp.email,
        code: otp,
        expiresAt: new Date(Date.now() + 5 * 60 * 1000)
    });
    
    await mailjetProvider.sendMail(sendOtp.email, 'new OTP', `<p>your new OTP is ${otp}</p>`)
    }

    async verifyAccount(verifyAccountDto:VerifyAccountDto){
        const user = await userRepository.findByEmail(verifyAccountDto.email)
    if(!user) throw new AppError("User not found", 404);

    if(user.isVerified === true) throw new AppError("Account is already verified", 400);

    const otp = await authRepository.getOtpByEmail(verifyAccountDto.email)
    if(!otp) throw new AppError("OTP expired", 400);
    if(otp.code !==  verifyAccountDto.code) throw new AppError("Invalid OTP", 400);

    const updatedUser = await userRepository.update({email:verifyAccountDto.email}, {isVerified: true})
    await authRepository.deleteOtp(verifyAccountDto.email);
    return updatedUser;
    }
}


export default new AuthService();