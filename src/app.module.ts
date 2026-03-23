import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductosModule } from './productos/productos.module';
import { AuthModule } from './auth/auth.module';
import * as dotenv from 'dotenv';
import { LotesModule } from './lotes/lotes.module';
import { VentasModule } from './ventas/ventas.module';
import { DetalleVentasModule } from './detalleventas/detalleventas.module';
import { CodigoBarraModule } from './codigosbarra/codigosbarra.module';

@Module({
  imports: [ProductosModule, AuthModule,LotesModule,VentasModule,DetalleVentasModule,CodigoBarraModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
dotenv.config();