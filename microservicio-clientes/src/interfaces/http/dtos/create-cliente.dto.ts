import {
    IsString,
    IsInt,
    IsBoolean,
    IsNotEmpty,
    Min,
    Length,
} from 'class-validator';

export class CreateClienteDto {
    @IsString()
    @IsNotEmpty()
    @Length(2, 50)
    nombre: string;

    @IsString()
    @IsNotEmpty()
    genero: string;

    @IsInt()
    @Min(0)
    edad: number;

    @IsString()
    @IsNotEmpty()
    identificacion: string;

    @IsString()
    @IsNotEmpty()
    direccion: string;

    @IsString()
    @IsNotEmpty()
    telefono: string;

    @IsString()
    @IsNotEmpty()
    clienteId: string;

    @IsString()
    @IsNotEmpty()
    @Length(4, 100)
    contrasena: string;

    @IsBoolean()
    estado: boolean;
}