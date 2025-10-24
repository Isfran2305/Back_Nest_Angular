import { MigrationInterface, QueryRunner } from "typeorm";

export class ElimandoCorreoTablaUsuario1761329259357 implements MigrationInterface {
    name = 'ElimandoCorreoTablaUsuario1761329259357'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "mail"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ADD "mail" character varying NOT NULL`);
    }

}
