import {IsString, IsInt, IsBoolean, IsNotEmpty, Min} from 'class-validator';

export class CreateClienteDto {
    @IsString()
    @IsNotEmpty()
    nombre: string;

    @IsString()
    genero: string;

    @IsInt()
    @Min(0)
    edad: number;

    @IsString()
    @IsNotEmpty()
    identificacion: string;

    @IsString()
    direccion: string;

    @IsString()
    telefono: string;

    @IsString()
    @IsNotEmpty()
    clienteId: string;

    @IsString()
    @IsNotEmpty()
    contrasena: string;

    @IsBoolean()
    estado: boolean;
}