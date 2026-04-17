import {Body, Controller, Get, Post, Param, Inject} from '@nestjs/common';
import {CreateClienteUseCase} from '../../application/use-cases/create-cliente.usecase';
import type {ClienteRepository} from "../../domain/repositories/cliente.repository";
import {CreateClienteDto} from "../http/dtos/create-cliente.dto";
import {ClienteMapper} from "../http/mappers/cliente.mapper";
import {FindClienteParamsDto} from "../http/dtos/find-cliente-params.dto";
import {FindClienteByIdUseCase} from "../../application/use-cases/buscar-cliente.usecase";
import {CLIENTE_REPOSITORY} from "../../domain/repositories/tokens";

@Controller('clientes')
export class ClienteController {

    constructor(
        private readonly createClienteUseCase: CreateClienteUseCase,
        private readonly findClienteByIdUseCase: FindClienteByIdUseCase,
        @Inject(CLIENTE_REPOSITORY)
        private readonly clienteRepository: ClienteRepository,
    ) {
    }

    @Post()
    async create(@Body() body: CreateClienteDto) {
        console.log(body);
        const cliente = await this.createClienteUseCase.execute(body);
        return ClienteMapper.toResponse(cliente);
    }

    @Get(':id')
    async findById(@Param() params: FindClienteParamsDto) {
        const cliente = await this.findClienteByIdUseCase.findById(params.id);
        return ClienteMapper.toResponse(cliente);
    }

    @Get()
    async findAll() {

        const clientes = await this.clienteRepository.findAll();
        console.log(clientes);
        return clientes.map(ClienteMapper.toResponse);
    }
}