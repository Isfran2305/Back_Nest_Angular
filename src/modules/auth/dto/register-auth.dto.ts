import { PartialType } from "@nestjs/mapped-types";
import { IsEmail, IsNotEmpty, MaxLength, MinLength } from "class-validator";
import { LoginAuthDto } from "./login-auth.dto";

export class RegisterAuthDto extends PartialType(LoginAuthDto){
    id?: number;
    @IsNotEmpty()
    name?: string;
    @IsNotEmpty()
    @IsEmail()
    email?: string;
    @IsNotEmpty()
    @MinLength(6)
    @MaxLength(20)
    password?: string;
}