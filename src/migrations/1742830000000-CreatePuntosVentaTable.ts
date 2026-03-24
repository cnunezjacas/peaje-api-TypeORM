import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreatePuntosVentaTable1742830000000 implements MigrationInterface {
  name = 'CreatePuntosVentaTable1742830000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "puntos_venta" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "codigo" character varying NOT NULL,
        "descripcion" character varying,
        "ip_caja" character varying NOT NULL,
        "ip_barrera" character varying NOT NULL,
        "visible" boolean NOT NULL DEFAULT true,
        "peaje_id" uuid NOT NULL,
        CONSTRAINT "PK_puntos_venta" PRIMARY KEY ("id"),
        CONSTRAINT "FK_puntos_venta_peaje" FOREIGN KEY ("peaje_id")
          REFERENCES "peajes"("id") ON DELETE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "puntos_venta"`);
  }
}
