import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { CodigosBarraController } from './codigosbarra.controller';
import { CodigosBarraService } from './codigosbarra.service';

@Module({
  imports: [PrismaModule],
  controllers: [CodigosBarraController],
  providers: [CodigosBarraService],
  exports: [CodigosBarraService]
})
export class CodigoBarraModule {}