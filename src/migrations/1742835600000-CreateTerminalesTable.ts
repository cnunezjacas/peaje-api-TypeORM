import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTerminalesTable1742835600000 implements MigrationInterface {
  name = 'CreateTerminalesTable1742835600000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TYPE "public"."terminales_estado_enum" AS ENUM('Activo', 'Inactivo', 'Roto')
    `);

    await queryRunner.query(`
      CREATE TABLE "terminales" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "no_terminal" character varying NOT NULL,
        "no_inventario" character varying NOT NULL,
        "estado" "public"."terminales_estado_enum" NOT NULL DEFAULT 'Activo',
        "codigo_acceso" character varying NOT NULL,
        "visible" boolean NOT NULL DEFAULT true,
        "punto_venta_id" uuid NOT NULL,
        CONSTRAINT "PK_terminales" PRIMARY KEY ("id"),
        CONSTRAINT "FK_terminales_punto_venta" FOREIGN KEY ("punto_venta_id")
          REFERENCES "puntos_venta"("id") ON DELETE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "terminales"`);
    await queryRunner.query(`DROP TYPE "public"."terminales_estado_enum"`);
  }
}
