import { Injectable } from "@nestjs/common";
import { StudentEntity } from "./entities/student.entity";

@Injectable()
export class StudentErrorRepository {
    private students: StudentEntity[] = [];
    private nextId: number = 1;

    findAll(): StudentEntity[] {
        throw new Error('Database connection failed');
    }

    create(data: Omit<StudentEntity, 'id'>): StudentEntity {
        throw new Error('Database connection failed');
    }

    findOne(id: number): StudentEntity   | undefined {
        throw new Error('Database connection failed');
    }
}