import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Exento } from './entities/exento.entity';
import { ExentoService } from './services/exento.service';
import { ExentoController } from './controllers/exento.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Exento])],
  controllers: [ExentoController],
  providers: [ExentoService],
  exports: [ExentoService],
})
export class ExentoModule {}
