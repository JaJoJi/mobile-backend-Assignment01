import { Injectable } from "@nestjs/common";
import { Student } from "./entities/student.entity";

@Injectable()
export class StudentRepository {
    private students: Student[] = [];
    private nextId: number = 1;

    findAll() {
        return this.students;
    }

    create(data: Omit<Student, 'id'>): Student {
        const student: Student = {
            id: this.nextId++,
            ...data,
        };

        this.students.push(student);

        return student;
    }

    findOne(id: number) {
        return this.students.find(student => student.id === id);
    }
}