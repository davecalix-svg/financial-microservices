import { BadRequestException } from '@nestjs/common';

export class ClienteAlreadyExistsException extends BadRequestException {
    constructor(message: string) {
        super(message);
    }
}