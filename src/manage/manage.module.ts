import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Peaje } from './entities/peaje.entity';
import { PuntoVenta } from './entities/punto-venta.entity';
import { Terminal } from './entities/terminal.entity';
import { Cliente } from './entities/cliente.entity';
import { OperacionesPago } from './entities/operaciones-pago.entity';
import { PeajeService } from './services/peaje.service';
import { PuntoVentaService } from './services/punto-venta.service';
import { TerminalService } from './services/terminal.service';
import { ClienteService } from './services/cliente.service';
import { OperacionesPagoService } from './services/operaciones-pago.service';
import { PeajeController } from './controllers/peaje.controller';
import { PuntoVentaController } from './controllers/punto-venta.controller';
import { TerminalController } from './controllers/terminal.controller';
import { ClienteController } from './controllers/cliente.controller';
import { OperacionesPagoController } from './controllers/operaciones-pago.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Peaje,
      PuntoVenta,
      Terminal,
      Cliente,
      OperacionesPago,
    ]),
  ],
  controllers: [
    PeajeController,
    PuntoVentaController,
    TerminalController,
    ClienteController,
    OperacionesPagoController,
  ],
  providers: [
    PeajeService,
    PuntoVentaService,
    TerminalService,
    ClienteService,
    OperacionesPagoService,
  ],
  exports: [
    PeajeService,
    PuntoVentaService,
    TerminalService,
    ClienteService,
    OperacionesPagoService,
  ],
})
export class ManageModule {}
