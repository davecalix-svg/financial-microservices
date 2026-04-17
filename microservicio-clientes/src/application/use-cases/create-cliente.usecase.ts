import {Cliente} from '../../domain/entities/cliente.entity';
import type {ClienteRepository} from '../../domain/repositories/cliente.repository';
import * as bcrypt from 'bcrypt';
import {CreateClienteDto} from "../../interfaces/http/dtos/create-cliente.dto";
import {Inject, Injectable} from "@nestjs/common";
import {CLIENTE_REPOSITORY} from "../../domain/repositories/tokens";

@Injectable()
export class CreateClienteUseCase {

    constructor(
        @Inject(CLIENTE_REPOSITORY)
        private readonly clienteRepository: ClienteRepository,
    ) {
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
}
