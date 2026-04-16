import {PrismaClient} from "@prisma/client";
import {Injectable, OnModuleDestroy, OnModuleInit} from "@nestjs/common";

@Injectable()
export class PrismaService extends PrismaClient
    implements OnModuleInit, OnModuleDestroy {

    async onModuleInit() {
        console.log('DATABASE_URL:', process.env.DATABASE_URL); // 👈 debug aquí
        await this.$connect();
    }

    async onModuleDestroy() {
        await this.$disconnect();
    }
}