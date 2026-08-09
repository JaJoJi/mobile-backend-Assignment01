import { Injectable } from "@nestjs/common";
import { StudentEntity } from "./entities/student.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateStudentDto } from "./dto/create-student.dto";

@Injectable()
export class studentRepository {
  constructor(
    @InjectRepository(StudentEntity)
    private readonly repository: Repository<StudentEntity>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: number) {
    return this.repository.findOneBy({ id });
  }

  create(student: CreateStudentDto) {
    const entity = this.repository.create(student);
    return this.repository.save(entity);
  }
}