import {Gender,Provider} from '../../user/model/user.model'

export interface RegisterDto {
    userName: string;
    email: string;
    password: string;
    provider: Provider;
    gender: Gender;
    isVerified: boolean
}

export interface LoginDto {
    email: string;
    password: string;
}

export interface SendOtp {
    email: string;
}

export interface VerifyAccountDto {
    email: string;
    code: string;
}