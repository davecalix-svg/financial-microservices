import {Module} from '@nestjs/common';
import {ClienteController} from './interfaces/controllers/cliente.controller';
import {PrismaService} from "./infrastructure/database/prisma/prisma.service";
import {PrismaClienteRepository} from "./infrastructure/database/prisma/prisma-cliente.repository";
import {CreateClienteUseCase} from "./application/use-cases/create-cliente.usecase";
import {ConfigModule} from "@nestjs/config";
import {CLIENTE_REPOSITORY} from "./domain/repositories/tokens";
import {FindClienteByIdUseCase} from "./application/use-cases/buscar-cliente.usecase";
import {ClienteRepository} from "./domain/repositories/cliente.repository";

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
            provide: CLIENTE_REPOSITORY,
            useClass: PrismaClienteRepository,
        },
        {
            provide: CreateClienteUseCase,
            useFactory: (repo: ClienteRepository) => new CreateClienteUseCase(repo),
            inject: [CLIENTE_REPOSITORY],
        },
        {
            provide: FindClienteByIdUseCase,
            useFactory: (repo: ClienteRepository) => new FindClienteByIdUseCase(repo),
            inject: [CLIENTE_REPOSITORY],
        },
    ]
})
export class AppModule { }