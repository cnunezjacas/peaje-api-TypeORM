import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Comprobante } from './entities/comprobante.entity';
import { ComprobanteService } from './services/comprobante.service';
import { ComprobanteController } from './controllers/comprobante.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Comprobante])],
  controllers: [ComprobanteController],
  providers: [ComprobanteService],
  exports: [ComprobanteService],
})
export class ComprobanteModule {}
