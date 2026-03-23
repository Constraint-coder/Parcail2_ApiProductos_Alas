import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy {

  async onModuleInit() {
    try {
        await this.$connect();
    console.log('✅ DB conectada');
    } catch (error) {
       console.log(' DB no conectada, revise o inicie el serivicio de base de datos');
       return;
    }
  
  }
  
  async onModuleDestroy() {
    await this.$disconnect();
  }
} 