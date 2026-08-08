import { IsEmail, IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateStudentDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    name!: string;

    @IsNotEmpty()
    @IsEmail()
    email!: string;
}
