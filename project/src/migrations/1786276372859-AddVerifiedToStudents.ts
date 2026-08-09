import { MigrationInterface, QueryRunner } from "typeorm";

export class AddVerifiedToStudents1786276372859 implements MigrationInterface {
    name = 'AddVerifiedToStudents1786276372859'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "students" ADD "verified" boolean NOT NULL DEFAULT false`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "students" DROP COLUMN "verified"`);
    }

}
