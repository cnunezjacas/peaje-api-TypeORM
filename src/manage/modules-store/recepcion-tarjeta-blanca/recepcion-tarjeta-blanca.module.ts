import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecepcionTarjetaBlanca } from './entities/recepcion-tarjeta-blanca.entity';
import { RecepcionTarjetaBlancaService } from './services/recepcion-tarjeta-blanca.service';
import { RecepcionTarjetaBlancaController } from './controllers/recepcion-tarjeta-blanca.controller';

@Module({
  imports: [TypeOrmModule.forFeature([RecepcionTarjetaBlanca])],
  controllers: [RecepcionTarjetaBlancaController],
  providers: [RecepcionTarjetaBlancaService],
  exports: [RecepcionTarjetaBlancaService],
})
export class RecepcionTarjetaBlancaModule {}