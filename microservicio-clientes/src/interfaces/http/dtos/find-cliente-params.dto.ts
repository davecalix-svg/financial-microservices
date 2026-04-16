import {IsNotEmpty, IsString} from "class-validator";

export class FindClienteParamsDto {
    @IsString()
    @IsNotEmpty()
    id: string;
}