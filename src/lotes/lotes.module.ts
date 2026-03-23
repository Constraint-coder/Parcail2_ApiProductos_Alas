import { Module } from '@nestjs/common';
import {LotesService } from './lotes.service';
import { LotesController } from './lotes.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  controllers: [LotesController],
  providers: [LotesService],
  imports: [PrismaModule]
})
export class LotesModule {}