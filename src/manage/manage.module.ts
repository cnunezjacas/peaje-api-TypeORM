import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Peaje } from './entities/peaje.entity';
import { PuntoVenta } from './entities/punto-venta.entity';
import { Terminal } from './entities/terminal.entity';
import { PeajeService } from './services/peaje.service';
import { PuntoVentaService } from './services/punto-venta.service';
import { TerminalService } from './services/terminal.service';
import { PeajeController } from './controllers/peaje.controller';
import { PuntoVentaController } from './controllers/punto-venta.controller';
import { TerminalController } from './controllers/terminal.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Peaje, PuntoVenta, Terminal])],
  controllers: [PeajeController, PuntoVentaController, TerminalController],
  providers: [PeajeService, PuntoVentaService, TerminalService],
  exports: [PeajeService, PuntoVentaService, TerminalService],
})
export class ManageModule {}
