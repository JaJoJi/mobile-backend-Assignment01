import { Injectable } from "@nestjs/common";
import { Student } from "./entities/student.entity";

@Injectable()
export class StudentErrorRepository {
    private students: Student[] = [];
    private nextId: number = 1;

    findAll(): Student[] {
        throw new Error('Database connection failed');
    }

    create(data: Omit<Student, 'id'>): Student {
        throw new Error('Database connection failed');
    }

    findOne(id: number): Student | undefined {
        throw new Error('Database connection failed');
    }
}