import { MigrationInterface, QueryRunner } from "typeorm";

export class InitBooks1796291444294 implements MigrationInterface {
    name = 'InitBooks1796291444294'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "books" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" character varying NOT NULL, "author" character varying NOT NULL, "year" integer NOT NULL, "totalCopies" integer NOT NULL, "availableCopies" integer NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_f3f2f25a099d24e12545b70b022" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "borrow_records" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "bookId" character varying NOT NULL, "customerId" character varying NOT NULL, "borrowedAt" TIMESTAMP NOT NULL DEFAULT now(), "returnedAt" TIMESTAMP, CONSTRAINT "PK_b403bf5f85354e7a86867585152" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "borrow_records"`);
        await queryRunner.query(`DROP TABLE "books"`);
    }

}
