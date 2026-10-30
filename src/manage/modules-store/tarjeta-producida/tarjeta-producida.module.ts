import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TarjetaProducida } from './entities/tarjeta-producida.entity';
import { TarjetaProducidaService } from './services/tarjeta-producida.service';
import { TarjetaProducidaController } from './controllers/tarjeta-producida.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TarjetaProducida])],
  controllers: [TarjetaProducidaController],
  providers: [TarjetaProducidaService],
  exports: [TarjetaProducidaService],
})
export class TarjetaProducidaModule {}
