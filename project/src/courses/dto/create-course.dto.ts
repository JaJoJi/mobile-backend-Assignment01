import { IsInt, IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateCourseDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    name!: string;

    @IsInt()
    @IsNotEmpty()
    availableSeats!: number;
}
