import { Module } from '@nestjs/common';

import { CuentaModule } from './cuenta/cuenta.module';
import { EstacionesModule } from './estaciones/estaciones.module';

@Module({
  imports: [EstacionesModule, CuentaModule],
})
export class EntityModule {}
