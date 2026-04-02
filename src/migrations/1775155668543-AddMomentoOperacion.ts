import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddMomentoOperacion1775155668543 implements MigrationInterface {
  name = 'AddMomentoOperacion1775155668543';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "operaciones_pago" ADD "momento_operacion" TIMESTAMP NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "operaciones_pago" DROP COLUMN "momento_operacion"`,
    );
  }
}
