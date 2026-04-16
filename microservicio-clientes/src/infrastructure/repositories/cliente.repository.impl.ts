import {ClienteRepository} from '../../domain/repositories/cliente.repository';
import {Cliente} from '../../domain/entities/cliente.entity';

export class ClienteRepositoryImpl implements ClienteRepository {
    private clientes: Cliente[] = [];

    async create(cliente: Cliente): Promise<Cliente> {
        this.clientes.push(cliente);
        return cliente;
    }

    async findById(clienteId: string): Promise<Cliente | null> {
        return this.clientes.find(c => c.clienteId === clienteId) || null;
    }

    async findAll(): Promise<Cliente[]> {
        return this.clientes;
    }
}