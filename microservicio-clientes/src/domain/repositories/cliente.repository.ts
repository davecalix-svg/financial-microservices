import { Cliente } from '../entities/cliente.entity';

export interface ClienteRepository {
  create(cliente: Cliente): Promise<Cliente>;
  findById(clienteId: string): Promise<Cliente | null>;
  findAll(): Promise<Cliente[]>;
}