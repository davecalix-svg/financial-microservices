export class ClienteNotFoundException extends Error {
    constructor(clienteId: string) {
        super(`Cliente con id ${clienteId} no encontrado`);
    }
}