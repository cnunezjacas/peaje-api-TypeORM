import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TarjetaBlanca } from './entities/tarjeta-blanca.entity';
import { CostoTarjetaBlanca } from './entities/costo-tarjeta-blanca.entity';
import { TarjetaBlancaService } from './services/tarjeta-blanca.service';
import { TarjetaBlancaController } from './controllers/tarjeta-blanca.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TarjetaBlanca, CostoTarjetaBlanca])],
  controllers: [TarjetaBlancaController],
  providers: [TarjetaBlancaService],
  exports: [TarjetaBlancaService],
})
export class TarjetaBlancaModule {}
