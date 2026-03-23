import { Module } from '@nestjs/common';
import { DetalleVentaService } from './detalleventas.service';
import { DetalleVentasController } from './detalleventas.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  controllers: [DetalleVentasController],
  providers: [DetalleVentaService],
  imports: [PrismaModule]
})
export class DetalleVentasModule {}