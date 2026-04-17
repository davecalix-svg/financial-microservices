import {Cliente} from '../../domain/entities/cliente.entity';
import type {ClienteRepository} from '../../domain/repositories/cliente.repository';
import * as bcrypt from 'bcrypt';
import {CreateClienteDto} from "../../interfaces/http/dtos/create-cliente.dto";
import {BadRequestException, Inject, Injectable} from "@nestjs/common";
import {CLIENTE_REPOSITORY} from "../../domain/repositories/tokens";
import {ClienteAlreadyExistsException} from "../../domain/exceptions/existing-client-found.exception";

@Injectable()
export class CreateClienteUseCase {

    constructor(
        @Inject(CLIENTE_REPOSITORY)
        private readonly clienteRepository: ClienteRepository,
    ) {
    }

    async execute(data: CreateClienteDto): Promise<Cliente> {

        const existing = await this.clienteRepository.findById(data.clienteId);

        if (existing) {
            throw new ClienteAlreadyExistsException(
                `Ya existe un cliente con el id ${data.clienteId}`
            );
        }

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
}
