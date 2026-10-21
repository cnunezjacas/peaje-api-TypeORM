import { Module } from '@nestjs/common';
import { TarjetaBlancaModule } from './tarjeta-blanca/tarjeta-blanca.module';

@Module({
  imports: [TarjetaBlancaModule],
})
export class StoreModule {}
