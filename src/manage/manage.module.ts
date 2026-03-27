import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Peaje } from './entities/peaje.entity';
import { PuntoVenta } from './entities/punto-venta.entity';
import { Terminal } from './entities/terminal.entity';
import { Cliente } from './entities/cliente.entity';
import { PeajeService } from './services/peaje.service';
import { PuntoVentaService } from './services/punto-venta.service';
import { TerminalService } from './services/terminal.service';
import { ClienteService } from './services/cliente.service';
import { PeajeController } from './controllers/peaje.controller';
import { PuntoVentaController } from './controllers/punto-venta.controller';
import { TerminalController } from './controllers/terminal.controller';
import { ClienteController } from './controllers/cliente.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Peaje, PuntoVenta, Terminal, Cliente])],
  controllers: [
    PeajeController,
    PuntoVentaController,
    TerminalController,
    ClienteController,
  ],
  providers: [PeajeService, PuntoVentaService, TerminalService, ClienteService],
  exports: [PeajeService, PuntoVentaService, TerminalService, ClienteService],
})
export class ManageModule {}
