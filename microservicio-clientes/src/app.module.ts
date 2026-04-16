import {Module} from '@nestjs/common';
import {ClienteController} from './interfaces/controllers/cliente.controller';
import {PrismaService} from "./infrastructure/database/prisma/prisma.service";
import {PrismaClienteRepository} from "./infrastructure/database/prisma/prisma-cliente.repository";
import {CreateClienteUseCase} from "./application/use-cases/create-cliente.usecase";
import {ConfigModule} from "@nestjs/config";

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: '.env',
        }),
    ],
    controllers: [ClienteController],
    providers: [
        PrismaService,
        {
            provide: 'ClienteRepository',
            useClass: PrismaClienteRepository,
        },
        {
            provide: CreateClienteUseCase,
            useFactory: (repo) => new CreateClienteUseCase(repo),
            inject: ['ClienteRepository'],
        },
    ],
})
export class AppModule {
}