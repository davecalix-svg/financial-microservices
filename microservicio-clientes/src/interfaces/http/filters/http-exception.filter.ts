import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
} from '@nestjs/common';

@Catch(HttpException)
export class GlobalExceptionFilter implements ExceptionFilter {
    catch(exception: HttpException, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();

        const status = exception.getStatus();
        const exceptionResponse = exception.getResponse();

        let message: any = exceptionResponse;

        if (typeof exceptionResponse === 'string') {
            message = [exceptionResponse];
        } else if (typeof exceptionResponse === 'object') {
            const res: any = exceptionResponse;
            message = res.message || res;
        }

        response.status(status).json({
            statusCode: status,
            message,
            timestamp: new Date().toISOString(),
        });
    }
}