import {Body, Controller, Get, Post, Param, Inject, NotFoundException} from '@nestjs/common';
import {CreateClienteUseCase} from '../../application/use-cases/create-cliente.usecase';
import type {ClienteRepository} from "../../domain/repositories/cliente.repository";
import {CreateClienteDto} from "../http/dtos/create-cliente.dto";
import {ClienteMapper} from "../http/mappers/cliente.mapper";
import {FindClienteParamsDto} from "../http/dtos/find-cliente-params.dto";

@Controller('clientes')
export class ClienteController {

    constructor(
        private readonly createClienteUseCase: CreateClienteUseCase,
        @Inject('ClienteRepository')
        private readonly clienteRepository: ClienteRepository,
    ) {
    }

    @Post()
    async create(@Body() body: CreateClienteDto) {
        const cliente = await this.createClienteUseCase.execute(body);
        return ClienteMapper.toResponse(cliente);
    }

    @Get(':id')
    async findById(@Param('id') params: FindClienteParamsDto) {

        const cliente = await this.createClienteUseCase.findById(params.id);
        return ClienteMapper.toResponse(cliente);
    }

    @Get()
    async findAll() {
        const clientes = await this.clienteRepository.findAll();
        return clientes.map(ClienteMapper.toResponse);
    }
}