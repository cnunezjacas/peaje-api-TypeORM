import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOAuthTables1773526076423 implements MigrationInterface {
  name = 'AddOAuthTables1773526076423';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "oauth_clients" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "clientId" character varying NOT NULL, "clientSecret" character varying NOT NULL, "redirectUris" text NOT NULL, "grants" text NOT NULL, "scopes" text, "name" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_b0c094fe1ef0a6c4af8f2b10be7" UNIQUE ("clientId"), CONSTRAINT "PK_c4759172d3431bae6f04e678e0d" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "oauth_tokens" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "accessToken" character varying NOT NULL, "accessTokenExpiresAt" TIMESTAMP NOT NULL, "refreshToken" character varying, "refreshTokenExpiresAt" TIMESTAMP, "scope" character varying, "clientId" uuid NOT NULL, "userId" uuid, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_d41d9ae6c789d78311f43754572" UNIQUE ("accessToken"), CONSTRAINT "UQ_114470cd5f69a26f2e42f330246" UNIQUE ("refreshToken"), CONSTRAINT "PK_71c8b8060826696206f973554fd" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "oauth_authorization_codes" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "code" character varying NOT NULL, "expiresAt" TIMESTAMP NOT NULL, "redirectUri" character varying NOT NULL, "scope" character varying, "clientId" uuid NOT NULL, "userId" uuid, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_fb91ab932cfbd694061501cc20f" UNIQUE ("code"), CONSTRAINT "PK_441350d3fce3606534fbb2c1197" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "oauth_tokens" ADD CONSTRAINT "FK_3d9dfb37837e5dd891bbc81b324" FOREIGN KEY ("clientId") REFERENCES "oauth_clients"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "oauth_tokens" ADD CONSTRAINT "FK_a8c200cc4c90d24e832caf0a180" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "oauth_authorization_codes" ADD CONSTRAINT "FK_64d965bd072ea24fb6da55468cd" FOREIGN KEY ("clientId") REFERENCES "oauth_clients"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "oauth_authorization_codes" ADD CONSTRAINT "FK_aa8d3560484944c19bdf79ffa16" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "oauth_authorization_codes" DROP CONSTRAINT "FK_aa8d3560484944c19bdf79ffa16"`,
    );
    await queryRunner.query(
      `ALTER TABLE "oauth_authorization_codes" DROP CONSTRAINT "FK_64d965bd072ea24fb6da55468cd"`,
    );
    await queryRunner.query(
      `ALTER TABLE "oauth_tokens" DROP CONSTRAINT "FK_a8c200cc4c90d24e832caf0a180"`,
    );
    await queryRunner.query(
      `ALTER TABLE "oauth_tokens" DROP CONSTRAINT "FK_3d9dfb37837e5dd891bbc81b324"`,
    );
    await queryRunner.query(`DROP TABLE "oauth_authorization_codes"`);
    await queryRunner.query(`DROP TABLE "oauth_tokens"`);
    await queryRunner.query(`DROP TABLE "oauth_clients"`);
  }
}
