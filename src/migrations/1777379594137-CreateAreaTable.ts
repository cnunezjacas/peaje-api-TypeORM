import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateAreaTable1777379594137 implements MigrationInterface {
    name = 'CreateAreaTable1777379594137'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "areas" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "codigo" character varying NOT NULL, "nombre" character varying NOT NULL, "visible" boolean NOT NULL DEFAULT true, CONSTRAINT "PK_5110493f6342f34c978c084d0d6" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "areas"`);
    }

}
