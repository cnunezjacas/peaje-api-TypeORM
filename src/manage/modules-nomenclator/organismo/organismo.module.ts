import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Organismo } from './entities/organismo.entity';
import { OrganismoService } from './services/organismo.service';
import { OrganismoController } from './controllers/organismo.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Organismo])],
  controllers: [OrganismoController],
  providers: [OrganismoService],
  exports: [OrganismoService],
})
export class OrganismoModule {}
