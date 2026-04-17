import {Cliente} from "src/domain/entities/cliente.entity";
import {ClienteRepository} from "../../../domain/repositories/cliente.repository";
import {PrismaService} from "./prisma.service";
import {Injectable} from "@nestjs/common";

@Injectable()
export class PrismaClienteRepository implements ClienteRepository {

    constructor(private readonly prisma: PrismaService) {
    }

    async create(cliente: Cliente): Promise<Cliente> {
        const data = await this.prisma.cliente.create({
            data: {
                clienteId: cliente.clienteId,
                nombre: cliente.nombre,
                genero: cliente.genero,
                edad: cliente.edad,
                identificacion: cliente.identificacion,
                direccion: cliente.direccion,
                telefono: cliente.telefono,
                contrasena: cliente.contrasena,
                estado: cliente.estado,
            },
        });

        return new Cliente(
            data.nombre,
            data.genero,
            data.edad,
            data.identificacion,
            data.direccion,
            data.telefono,
            data.clienteId,
            data.contrasena,
            data.estado,
        );
    }

    async findAll(): Promise<Cliente[]> {
        const clientes = await this.prisma.cliente.findMany();

        return clientes.map(x => new Cliente(
            x.nombre,
            x.genero,
            x.edad,
            x.identificacion,
            x.direccion,
            x.telefono,
            x.clienteId,
            x.contrasena,
            x.estado,
        ));
    }

    async findById(clienteId: string): Promise<Cliente | null> {
        const cliente = await this.prisma.cliente.findUnique({
            where: {clienteId: clienteId },
        });

        if (!cliente) return null;

        return new Cliente(
            cliente.nombre,
            cliente.genero,
            cliente.edad,
            cliente.identificacion,
            cliente.direccion,
            cliente.telefono,
            cliente.clienteId,
            cliente.contrasena,
            cliente.estado,
        );
    }
}