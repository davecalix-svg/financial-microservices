import {Persona} from './persona.entity';

export class Cliente extends Persona {
    constructor(
        nombre: string,
        genero: string,
        edad: number,
        identificacion: string,
        direccion: string,
        telefono: string,
        public clienteId: string,
        public contrasena: string,
        public estado: boolean,
    ) {
        super(nombre, genero, edad, identificacion, direccion, telefono);
    }
}