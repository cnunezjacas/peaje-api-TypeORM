import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TipoCuenta } from './entities/tipo-cuenta.entity';
import { TipoCuentaService } from './services/tipo-cuenta.service';
import { TipoCuentaController } from './controllers/tipo-cuenta.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TipoCuenta])],
  controllers: [TipoCuentaController],
  providers: [TipoCuentaService],
  exports: [TipoCuentaService],
})
export class TipoCuentaModule {}
