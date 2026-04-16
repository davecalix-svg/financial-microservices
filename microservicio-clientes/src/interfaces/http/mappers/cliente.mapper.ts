import {Cliente} from '../../../domain/entities/cliente.entity';
import {ClienteResponseDto} from '../dtos/cliente-response.dto';

export class ClienteMapper {
    static toResponse(cliente: Cliente): ClienteResponseDto {
        return {
            clienteId: cliente.clienteId,
            nombre: cliente.nombre,
            genero: cliente.genero,
            edad: cliente.edad,
            identificacion: cliente.identificacion,
            direccion: cliente.direccion,
            telefono: cliente.telefono,
            estado: cliente.estado,
        };
    }
}