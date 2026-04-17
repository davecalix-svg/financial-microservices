import {Cliente} from "@prisma/client";
import {ClienteNotFoundException} from "../../domain/exceptions/cliente-not-found.exception";
import {ClienteRepository} from "../../domain/repositories/cliente.repository";

export class FindClienteByIdUseCase {
    constructor(private readonly clienteRepository: ClienteRepository) {
    }

    async findById(clienteId: string): Promise<Cliente>{

        const cliente = await this.clienteRepository.findById(clienteId);
        if (!cliente) {
            throw new ClienteNotFoundException(clienteId);
        }
        return cliente;
    }
}