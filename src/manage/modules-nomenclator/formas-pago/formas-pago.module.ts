import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FormasDePago } from './entities/formas-pago.entity';
import { FormasDePagoService } from './services/formas-pago.service';
import { FormasDePagoController } from './controllers/formas-pago.controller';

@Module({
  imports: [TypeOrmModule.forFeature([FormasDePago])],
  controllers: [FormasDePagoController],
  providers: [FormasDePagoService],
  exports: [FormasDePagoService],
})
export class FormasDePagoModule {}
