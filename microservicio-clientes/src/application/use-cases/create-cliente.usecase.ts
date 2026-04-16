import {Cliente} from '../../domain/entities/cliente.entity';
import {ClienteRepository} from '../../domain/repositories/cliente.repository';
import * as bcrypt from 'bcrypt';
import {CreateClienteDto} from "../../interfaces/http/dtos/create-cliente.dto";
import {ClienteNotFoundException} from "../../domain/exceptions/cliente-not-found.exception";

export class CreateClienteUseCase {
    constructor(private readonly clienteRepository: ClienteRepository) {
    }

    async execute(data: CreateClienteDto): Promise<Cliente> {

        const hashedPassword = await bcrypt.hash(data.contrasena, 10);
        const cliente = new Cliente(
            data.nombre,
            data.genero,
            data.edad,
            data.identificacion,
            data.direccion,
            data.telefono,
            data.clienteId,
            hashedPassword,
            data.estado,
        );

        return this.clienteRepository.create(cliente);
    }

    async findById(clienteId: string): Promise<Cliente>{
        const cliente = await this.clienteRepository.findById(clienteId);
        if (!cliente) {
            throw new ClienteNotFoundException(clienteId);
        }

        return cliente;
    }
}