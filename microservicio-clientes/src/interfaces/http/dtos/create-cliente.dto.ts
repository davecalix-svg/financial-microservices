import {
    IsString,
    IsInt,
    IsBoolean,
    IsNotEmpty,
    Min,
    Length,
} from 'class-validator';
import {Type} from 'class-transformer';

export class CreateClienteDto {
    @IsString({message: 'El nombre debe ser un texto'})
    @IsNotEmpty({message: 'El nombre es obligatorio'})
    @Length(2, 50, {message: 'El nombre debe tener entre 2 y 50 caracteres'})
    nombre: string;

    @IsString({message: 'El género debe ser un texto'})
    @IsNotEmpty({message: 'El género es obligatorio'})
    genero: string;

    @Type(() => Number)
    @IsInt({message: 'La edad debe ser un número entero'})
    @Min(0, {message: 'La edad no puede ser menor que 0'})
    edad: number;

    @IsString({message: 'La identificación debe ser un texto'})
    @IsNotEmpty({message: 'La identificación es obligatoria'})
    identificacion: string;

    @IsString({message: 'La dirección debe ser un texto'})
    @IsNotEmpty({message: 'La dirección es obligatoria'})
    direccion: string;

    @IsString({message: 'El teléfono debe ser un texto'})
    @IsNotEmpty({message: 'El teléfono es obligatorio'})
    telefono: string;

    @IsString({message: 'El clienteId debe ser un texto'})
    @IsNotEmpty({message: 'El clienteId es obligatorio'})
    clienteId: string;

    @IsString({message: 'La contraseña debe ser un texto'})
    @IsNotEmpty({message: 'La contraseña es obligatoria'})
    @Length(4, 100, {message: 'La contraseña debe tener entre 4 y 100 caracteres'})
    contrasena: string;

    @Type(() => Boolean)
    @IsBoolean({message: 'El estado debe ser verdadero o falso'})
    estado: boolean;
}