import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Estaciones } from './entities/estaciones.entity';
import { EstacionesService } from './services/estaciones.service';
import { EstacionesController } from './controllers/estaciones.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Estaciones])],
  controllers: [EstacionesController],
  providers: [EstacionesService],
  exports: [EstacionesService, TypeOrmModule],
})
export class EstacionesModule {}
