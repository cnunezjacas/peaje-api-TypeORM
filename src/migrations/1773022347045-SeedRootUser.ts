import { MigrationInterface, QueryRunner } from 'typeorm';
import * as bcrypt from 'bcrypt';

export class SeedRootUser1773022347045 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const hashedPassword = await bcrypt.hash('Aqwerty12*', 10);

    await queryRunner.query(
      `INSERT INTO users (username, password, name, visible) VALUES ($1, $2, $3, $4)`,
      ['root', hashedPassword, 'Root User', true],
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM users WHERE username = 'root'`);
  }
}
