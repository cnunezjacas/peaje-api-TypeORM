import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterPeajeAddFields1742825334000 implements MigrationInterface {
  name = 'AlterPeajeAddFields1742825334000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "peajes" ADD "codigo" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "peajes" ADD "direccion" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "peajes" ADD "provincia" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "peajes" ADD "municipio" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "peajes" ADD "telefono" character varying NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "peajes" ADD "nit" integer NOT NULL`);
    await queryRunner.query(
      `ALTER TABLE "peajes" ADD "banco_cup" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "peajes" ADD "titular_cup" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "peajes" ADD "cuenta_cup" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "peajes" ADD "banco_div" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "peajes" ADD "titular_div" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "peajes" ADD "cuenta_div" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "peajes" ADD "registro_comercial" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "peajes" ADD "registro_mercantil" character varying NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "peajes" DROP COLUMN "registro_mercantil"`,
    );
    await queryRunner.query(
      `ALTER TABLE "peajes" DROP COLUMN "registro_comercial"`,
    );
    await queryRunner.query(`ALTER TABLE "peajes" DROP COLUMN "cuenta_div"`);
    await queryRunner.query(`ALTER TABLE "peajes" DROP COLUMN "titular_div"`);
    await queryRunner.query(`ALTER TABLE "peajes" DROP COLUMN "banco_div"`);
    await queryRunner.query(`ALTER TABLE "peajes" DROP COLUMN "cuenta_cup"`);
    await queryRunner.query(`ALTER TABLE "peajes" DROP COLUMN "titular_cup"`);
    await queryRunner.query(`ALTER TABLE "peajes" DROP COLUMN "banco_cup"`);
    await queryRunner.query(`ALTER TABLE "peajes" DROP COLUMN "nit"`);
    await queryRunner.query(`ALTER TABLE "peajes" DROP COLUMN "telefono"`);
    await queryRunner.query(`ALTER TABLE "peajes" DROP COLUMN "municipio"`);
    await queryRunner.query(`ALTER TABLE "peajes" DROP COLUMN "provincia"`);
    await queryRunner.query(`ALTER TABLE "peajes" DROP COLUMN "direccion"`);
    await queryRunner.query(`ALTER TABLE "peajes" DROP COLUMN "codigo"`);
  }
}
