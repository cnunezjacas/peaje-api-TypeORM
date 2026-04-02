import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateOperacionesPagoTable1775146146076 implements MigrationInterface {
  name = 'CreateOperacionesPagoTable1775146146076';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."operaciones_pago_metodo_pago_enum" AS ENUM('Efectivo_CUP', 'Efectivo_Divisa', 'Tarjeta_Peaje', 'Tarjeta_Internacional', 'Exento_Pago')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."operaciones_pago_tipo_operacion_enum" AS ENUM('Debito', 'Credito')`,
    );
    await queryRunner.query(
      `CREATE TABLE "operaciones_pago" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "metodo_pago" "public"."operaciones_pago_metodo_pago_enum" NOT NULL, "monto" numeric(10,2) NOT NULL, "tarjeta" character varying, "tipo_operacion" "public"."operaciones_pago_tipo_operacion_enum" NOT NULL, "extra_data" jsonb, "oAuthClientId" uuid, CONSTRAINT "PK_8193e140853661cba3989094bca" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "operaciones_pago" ADD CONSTRAINT "FK_7b4c8a6495b2665d45d8f51d483" FOREIGN KEY ("oAuthClientId") REFERENCES "oauth_clients"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "operaciones_pago" DROP CONSTRAINT "FK_7b4c8a6495b2665d45d8f51d483"`,
    );
    await queryRunner.query(`DROP TABLE "operaciones_pago"`);
    await queryRunner.query(
      `DROP TYPE "public"."operaciones_pago_tipo_operacion_enum"`,
    );
    await queryRunner.query(
      `DROP TYPE "public"."operaciones_pago_metodo_pago_enum"`,
    );
  }
}
