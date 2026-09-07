import { Module } from '@nestjs/common';

/* ============================================== */
/* =============== MODEL OF MANAGE ============== */
/* ============================================== */
import { ProvinciaModule } from './provincia/provincia.module';

import { MunicipioModule } from './municipio/municipio.module';

import { OrganismoModule } from './organismo/organismo.module';

import { BancoModule } from './banco/banco.module';

/*import { MonedaModule } from './moneda/moneda.module';

import { ComprobanteModule } from './comprobante/comprobante.module';

import { Forma_pagoModule } from './formas_pago/formas_pago.module';



import { Tipo_cuentaModule } from './banco/tipo_cuenta.module';

import { ExentoModule } from './exento/exento.module';

import { VehiculoModule } from './vehiculo/vehiculo.module'; */

@Module({
  imports: [
    ProvinciaModule,
    MunicipioModule,
    OrganismoModule,
    BancoModule,
    /*MonedaModule,
    ComprobanteModule,
    Forma_pagoModule,
    Tipo_cuentaModule,
    ExentoModule,
    VehiculoModule, */
    // ... etc
  ],
  controllers: [],
  providers: [],
})
export class NomenclatorModule {}
