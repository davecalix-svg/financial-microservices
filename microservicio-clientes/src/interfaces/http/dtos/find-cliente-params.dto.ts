import { IsString, IsNotEmpty } from 'class-validator';

export class FindClienteParamsDto {
    @IsString()
    @IsNotEmpty()
    id: string;
}