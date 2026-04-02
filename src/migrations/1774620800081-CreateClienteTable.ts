import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateClienteTable1774620800081 implements MigrationInterface {
  name = 'CreateClienteTable1774620800081';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "puntos_venta" DROP CONSTRAINT "FK_puntos_venta_peaje"`,
    );
    await queryRunner.query(
      `ALTER TABLE "terminales" DROP CONSTRAINT "FK_terminales_punto_venta"`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."clientes_categoria_enum" AS ENUM('Persona Natural', 'Persona Jurídica')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."clientes_provincia_enum" AS ENUM('Pinar del Río', 'Artemisa', 'La Habana', 'Mayabeque', 'Matanzas', 'Villa Clara', 'Cienfuegos', 'Sancti Spíritus', 'Ciego de Ávila', 'Camagüey', 'Las Tunas', 'Holguín', 'Granma', 'Santiago de Cuba', 'Guantánamo', 'Isla de la Juventud')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."clientes_municipio_enum" AS ENUM('Sandino', 'Mantua', 'Minas de Matahambre', 'Viñales', 'La Palma', 'Los Palacios', 'Consolación del Sur', 'Pinar del Río', 'San Luis (Pinar del Río)', 'San Juan y Martínez', 'Guane', 'Bahía Honda', 'Mariel', 'Guanajay', 'Caimito', 'Bauta', 'San Antonio de los Baños', 'Güira de Melena', 'Alquízar', 'Artemisa', 'Candelaria', 'San Cristóbal', 'Playa', 'Plaza de la Revolución', 'Centro Habana', 'La Habana Vieja', 'Regla', 'La Habana del Este', 'Guanabacoa', 'San Miguel del Padrón', 'Diez de Octubre', 'Cerro', 'Marianao', 'La Lisa', 'Boyeros', 'Arroyo Naranjo', 'Cotorro', 'Bejucal', 'San José de las Lajas', 'Jaruco', 'Santa Cruz del Norte', 'Madruga', 'Nueva Paz', 'San Nicolás', 'Güines', 'Melena del Sur', 'Batabanó', 'Quivicán', 'Matanzas', 'Cárdenas', 'Martí', 'Colón', 'Perico', 'Jovellanos', 'Pedro Betancourt', 'Limonar', 'Unión de Reyes', 'Ciénaga de Zapata', 'Jagüey Grande', 'Calimete', 'Los Arabos', 'Corralillo', 'Quemado de Güines', 'Sagua la Grande', 'Encrucijada', 'Camajuaní', 'Caibarién', 'Remedios', 'Placetas', 'Santa Clara', 'Cifuentes', 'Santo Domingo', 'Ranchuelo', 'Manicaragua', 'Aguada de Pasajeros', 'Rodas', 'Palmira', 'Lajas', 'Cruces', 'Cumanayagua', 'Cienfuegos', 'Abreus', 'Yaguajay', 'Jatibonico', 'Taguasco', 'Cabaiguán', 'Fomento', 'Trinidad', 'Sancti Spíritus', 'La Sierpe', 'Morón', 'Chambas', 'Florencia', 'Ciro Redondo', 'La Cuba', 'Baraguá', 'Bolivia', 'Majagua', 'Ciego de Ávila', 'Venezuela', 'Carlos Manuel de Céspedes', 'Esmeralda', 'Sierra de Cubitas', 'Minas', 'Nuevitas', 'Guáimaro', 'Sibanicú', 'Camagüey', 'Florida', 'Vertientes', 'Jimaguayú', 'Najasa', 'Santa Cruz del Sur', 'Manatí', 'Puerto Padre', 'Jesús Menéndez', 'Majibacoa', 'Las Tunas', 'Jobabo', 'Colombia', 'Amancio', 'Gibara', 'Rafael Freyre', 'Banes', 'Antilla', 'Báguanos', 'Holguín', 'Calixto García', 'Cacocum', 'Urbano Noris', 'Cueto', 'Mayarí', 'Frank País', 'Sagua de Tánamo', 'Moa', 'Río Cauto', 'Cauto Cristo', 'Jiguaní', 'Bayamo', 'Yara', 'Manzanillo', 'Campechuela', 'Media Luna', 'Niquero', 'Pilón', 'Bartolomé Masó', 'Buey Arriba', 'Guisa', 'Contramaestre', 'Mella', 'San Luis (Santiago de Cuba)', 'Segundo Frente', 'Songo-La Maya', 'Santiago de Cuba', 'Palma Soriano', 'Tercer Frente', 'Guamá', 'El Salvador', 'Manuel Tames', 'Yateras', 'Baracoa', 'Maisí', 'Imías', 'San Antonio del Sur', 'Caimanera', 'Guantánamo', 'Niceto Pérez', 'Nueva Gerona')`,
    );
    await queryRunner.query(
      `CREATE TABLE "clientes" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "categoria" "public"."clientes_categoria_enum" NOT NULL, "codigo" character varying NOT NULL, "nombre" character varying NOT NULL, "siglas" character varying, "organismo" character varying, "id_tributaria" character varying, "banco_cup" character varying, "titular_cup" character varying, "cuenta_cup" character varying, "banco_div" character varying, "titular_div" character varying, "cuenta_div" character varying, "registro_comercial" character varying, "registro_mercantil" character varying, "telefonos" text array NOT NULL DEFAULT '{}', "provincia" "public"."clientes_provincia_enum" NOT NULL, "municipio" "public"."clientes_municipio_enum" NOT NULL, "direccion" character varying NOT NULL, "visible" boolean NOT NULL DEFAULT true, CONSTRAINT "UQ_38777c5bca00ee20f9b57bc4b38" UNIQUE ("codigo"), CONSTRAINT "PK_d76bf3571d906e4e86470482c08" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "puntos_venta" ADD CONSTRAINT "FK_495ef29f8c054e588a0e902d740" FOREIGN KEY ("peaje_id") REFERENCES "peajes"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "terminales" ADD CONSTRAINT "FK_d87326616c19bf7aa4a61c2db22" FOREIGN KEY ("punto_venta_id") REFERENCES "puntos_venta"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "terminales" DROP CONSTRAINT "FK_d87326616c19bf7aa4a61c2db22"`,
    );
    await queryRunner.query(
      `ALTER TABLE "puntos_venta" DROP CONSTRAINT "FK_495ef29f8c054e588a0e902d740"`,
    );
    await queryRunner.query(`DROP TABLE "clientes"`);
    await queryRunner.query(`DROP TYPE "public"."clientes_municipio_enum"`);
    await queryRunner.query(`DROP TYPE "public"."clientes_provincia_enum"`);
    await queryRunner.query(`DROP TYPE "public"."clientes_categoria_enum"`);
    await queryRunner.query(
      `ALTER TABLE "terminales" ADD CONSTRAINT "FK_terminales_punto_venta" FOREIGN KEY ("punto_venta_id") REFERENCES "puntos_venta"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "puntos_venta" ADD CONSTRAINT "FK_puntos_venta_peaje" FOREIGN KEY ("peaje_id") REFERENCES "peajes"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }
}
