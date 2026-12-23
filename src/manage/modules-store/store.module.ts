import { Module } from '@nestjs/common';
import { TarjetaBlancaModule } from './tarjeta-blanca/tarjeta-blanca.module';
import { TarjetaProducidaModule } from './tarjeta-producida/tarjeta-producida.module';
import { RecepcionTarjetaBlancaModule } from './recepcion-tarjeta-blanca/recepcion-tarjeta-blanca.module';

@Module({
  imports: [
    TarjetaBlancaModule,
    TarjetaProducidaModule,
    RecepcionTarjetaBlancaModule,
  ],
})
export class StoreModule {}
