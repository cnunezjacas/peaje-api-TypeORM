import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Peaje } from './entities/peaje.entity';
import { PuntoVenta } from './entities/punto-venta.entity';
import { Terminal } from './entities/terminal.entity';
import { Cliente } from './entities/cliente.entity';
import { OperacionesPago } from './entities/operaciones-pago.entity';
import { Operador } from './entities/operador.entity';
import { Proveedor } from './entities/proveedor.entity';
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
import { OperadorController } from './controllers/operador.controller';
import { ProveedorController } from './controllers/proveedor.controller';
import { OperadorService } from './services/operador.service';
import { ProveedorService } from './services/proveedor.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Peaje,
      PuntoVenta,
      Terminal,
      Cliente,
      OperacionesPago,
      Operador,
      Proveedor,
    ]),
  ],
  controllers: [
    PeajeController,
    PuntoVentaController,
    TerminalController,
    ClienteController,
    OperacionesPagoController,
    OperadorController,
    ProveedorController,
  ],
  providers: [
    PeajeService,
    PuntoVentaService,
    TerminalService,
    ClienteService,
    OperacionesPagoService,
    OperadorService,
    ProveedorService,
  ],
  exports: [
    PeajeService,
    PuntoVentaService,
    TerminalService,
    ClienteService,
    OperacionesPagoService,
    OperadorService,
    ProveedorService,
  ],
})
export class ManageModule {}
