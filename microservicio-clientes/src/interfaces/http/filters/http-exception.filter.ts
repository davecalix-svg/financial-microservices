import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ClienteNotFoundException } from '../../../domain/exceptions/cliente-not-found.exception';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        let status = HttpStatus.INTERNAL_SERVER_ERROR;
        let message = 'Internal server error';

        if (exception instanceof ClienteNotFoundException) {
            status = HttpStatus.NOT_FOUND;
            message = exception.message;
        }

        else if (exception?.code === 'P2002') {
            status = HttpStatus.CONFLICT;
            message = 'Cliente ya existe';
        }

        response.status(status).json({
            statusCode: status,
            message,
            timestamp: new Date().toISOString(),
            path: request.url,
        });
    }
}