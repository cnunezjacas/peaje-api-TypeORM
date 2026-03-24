import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreatePeajeTable1773184712924 implements MigrationInterface {
  name = 'CreatePeajeTable1773184712924';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "peajes" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "nombre" character varying NOT NULL, "visible" boolean NOT NULL DEFAULT true, CONSTRAINT "PK_d849185d54fecf88d33ac8d61bd" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "peajes"`);
  }
}
