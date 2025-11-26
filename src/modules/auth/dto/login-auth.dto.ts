import { IsEmail, isEmail, IsNotEmpty, isNotEmpty, MaxLength, MinLength, minLength } from "class-validator";
import { User } from "../interfaces/user.interface"

export class LoginAuthDto implements User {

    @IsEmail()
    @IsNotEmpty()
    email: string;
    @MinLength(6)
    @MaxLength(25)
    @IsNotEmpty()
    password: string;
}