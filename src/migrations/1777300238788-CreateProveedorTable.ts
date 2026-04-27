import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateProveedorTable1777300238788 implements MigrationInterface {
    name = 'CreateProveedorTable1777300238788'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "proveedores" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "codigo" character varying NOT NULL, "nombre" character varying NOT NULL, "visible" boolean NOT NULL DEFAULT true, CONSTRAINT "PK_1dcf121f19f362fb1b4c0a493a9" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "proveedores"`);
    }

}
