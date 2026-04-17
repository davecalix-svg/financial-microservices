import {NotFoundException} from "@nestjs/common";

export class ClienteNotFoundException extends NotFoundException {
    constructor(clienteId: string) {
        super(`Cliente con id ${clienteId} no encontrado`);
    }
}