import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterPeajeEnumColumns1742826184000 implements MigrationInterface {
  name = 'AlterPeajeEnumColumns1742826184000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create PROVINCIA enum type
    await queryRunner.query(`
      CREATE TYPE "public"."peajes_provincia_enum" AS ENUM(
        'Pinar del Río', 'Artemisa', 'La Habana', 'Mayabeque', 'Matanzas',
        'Villa Clara', 'Cienfuegos', 'Sancti Spíritus', 'Ciego de Ávila',
        'Camagüey', 'Las Tunas', 'Holguín', 'Granma', 'Santiago de Cuba',
        'Guantánamo', 'Isla de la Juventud'
      )
    `);

    // Create MUNICIPIO enum type
    await queryRunner.query(`
      CREATE TYPE "public"."peajes_municipio_enum" AS ENUM(
        'Sandino', 'Mantua', 'Minas de Matahambre', 'Viñales', 'La Palma',
        'Los Palacios', 'Consolación del Sur', 'Pinar del Río', 'San Luis (Pinar del Río)',
        'San Juan y Martínez', 'Guane',
        'Bahía Honda', 'Mariel', 'Guanajay', 'Caimito', 'Bauta',
        'San Antonio de los Baños', 'Güira de Melena', 'Alquízar', 'Artemisa',
        'Candelaria', 'San Cristóbal',
        'Playa', 'Plaza de la Revolución', 'Centro Habana', 'La Habana Vieja',
        'Regla', 'La Habana del Este', 'Guanabacoa', 'San Miguel del Padrón',
        'Diez de Octubre', 'Cerro', 'Marianao', 'La Lisa', 'Boyeros',
        'Arroyo Naranjo', 'Cotorro',
        'Bejucal', 'San José de las Lajas', 'Jaruco', 'Santa Cruz del Norte',
        'Madruga', 'Nueva Paz', 'San Nicolás', 'Güines', 'Melena del Sur',
        'Batabanó', 'Quivicán',
        'Matanzas', 'Cárdenas', 'Martí', 'Colón', 'Perico', 'Jovellanos',
        'Pedro Betancourt', 'Limonar', 'Unión de Reyes', 'Ciénaga de Zapata',
        'Jagüey Grande', 'Calimete', 'Los Arabos',
        'Corralillo', 'Quemado de Güines', 'Sagua la Grande', 'Encrucijada',
        'Camajuaní', 'Caibarién', 'Remedios', 'Placetas', 'Santa Clara',
        'Cifuentes', 'Santo Domingo', 'Ranchuelo', 'Manicaragua',
        'Aguada de Pasajeros', 'Rodas', 'Palmira', 'Lajas', 'Cruces',
        'Cumanayagua', 'Cienfuegos', 'Abreus',
        'Yaguajay', 'Jatibonico', 'Taguasco', 'Cabaiguán', 'Fomento',
        'Trinidad', 'Sancti Spíritus', 'La Sierpe',
        'Morón', 'Chambas', 'Florencia', 'Ciro Redondo', 'La Cuba',
        'Baraguá', 'Bolivia', 'Majagua', 'Ciego de Ávila', 'Venezuela',
        'Carlos Manuel de Céspedes', 'Esmeralda', 'Sierra de Cubitas', 'Minas',
        'Nuevitas', 'Guáimaro', 'Sibanicú', 'Camagüey', 'Florida', 'Vertientes',
        'Jimaguayú', 'Najasa', 'Santa Cruz del Sur',
        'Manatí', 'Puerto Padre', 'Jesús Menéndez', 'Majibacoa', 'Las Tunas',
        'Jobabo', 'Colombia', 'Amancio',
        'Gibara', 'Rafael Freyre', 'Banes', 'Antilla', 'Báguanos', 'Holguín',
        'Calixto García', 'Cacocum', 'Urbano Noris', 'Cueto', 'Mayarí',
        'Frank País', 'Sagua de Tánamo', 'Moa',
        'Río Cauto', 'Cauto Cristo', 'Jiguaní', 'Bayamo', 'Yara', 'Manzanillo',
        'Campechuela', 'Media Luna', 'Niquero', 'Pilón', 'Bartolomé Masó',
        'Buey Arriba', 'Guisa',
        'Contramaestre', 'Mella', 'San Luis (Santiago de Cuba)', 'Segundo Frente',
        'Songo-La Maya', 'Santiago de Cuba', 'Palma Soriano', 'Tercer Frente', 'Guamá',
        'El Salvador', 'Manuel Tames', 'Yateras', 'Baracoa', 'Maisí', 'Imías',
        'San Antonio del Sur', 'Caimanera', 'Guantánamo', 'Niceto Pérez',
        'Nueva Gerona'
      )
    `);

    // Alter provincia column: varchar -> enum
    await queryRunner.query(`
      ALTER TABLE "peajes"
      ALTER COLUMN "provincia" TYPE "public"."peajes_provincia_enum"
      USING "provincia"::"public"."peajes_provincia_enum"
    `);

    // Alter municipio column: varchar -> enum
    await queryRunner.query(`
      ALTER TABLE "peajes"
      ALTER COLUMN "municipio" TYPE "public"."peajes_municipio_enum"
      USING "municipio"::"public"."peajes_municipio_enum"
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Revert municipio column to varchar
    await queryRunner.query(`
      ALTER TABLE "peajes"
      ALTER COLUMN "municipio" TYPE character varying
      USING "municipio"::text
    `);

    // Revert provincia column to varchar
    await queryRunner.query(`
      ALTER TABLE "peajes"
      ALTER COLUMN "provincia" TYPE character varying
      USING "provincia"::text
    `);

    await queryRunner.query(`DROP TYPE "public"."peajes_municipio_enum"`);
    await queryRunner.query(`DROP TYPE "public"."peajes_provincia_enum"`);
  }
}
