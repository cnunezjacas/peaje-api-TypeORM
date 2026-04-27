import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateOperadorTable1777296724551 implements MigrationInterface {
  name = 'CreateOperadorTable1777296724551';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."operadores_rol_enum" AS ENUM('Cobrador', 'Supervisor', 'Administrador')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."operadores_estado_enum" AS ENUM('Activo', 'Inactivo')`,
    );
    await queryRunner.query(
      `CREATE TABLE "operadores" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "nombre" character varying NOT NULL, "rol" "public"."operadores_rol_enum" NOT NULL, "estado" "public"."operadores_estado_enum" NOT NULL DEFAULT 'Activo', "codigo" character varying NOT NULL, "visible" boolean NOT NULL DEFAULT true, "peajeId" uuid, CONSTRAINT "PK_1b500ff0acb5b5061f998a8bf77" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "operadores" ADD CONSTRAINT "FK_4b930044a4302faa855e7f6cf6b" FOREIGN KEY ("peajeId") REFERENCES "peajes"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "operadores" DROP CONSTRAINT "FK_4b930044a4302faa855e7f6cf6b"`,
    );
    await queryRunner.query(`DROP TABLE "operadores"`);
    await queryRunner.query(`DROP TYPE "public"."operadores_estado_enum"`);
    await queryRunner.query(`DROP TYPE "public"."operadores_rol_enum"`);
  }
}
