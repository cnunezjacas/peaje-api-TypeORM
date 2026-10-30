import { Module } from '@nestjs/common';
import { TarjetaBlancaModule } from './tarjeta-blanca/tarjeta-blanca.module';
import { TarjetaProducidaModule } from './tarjeta-producida/tarjeta-producida.module';

@Module({
  imports: [TarjetaBlancaModule, TarjetaProducidaModule],
})
export class StoreModule {}
