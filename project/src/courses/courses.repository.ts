import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CourseEntity } from "./entities/course.entity";
import { CreateCourseDto } from "./dto/create-course.dto";

@Injectable()
export class courseRepository {
  constructor(
    @InjectRepository(CourseEntity)
    private readonly repository: Repository<CourseEntity>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: number) {
    return this.repository.findOneBy({ id });
  }

  create(course: CreateCourseDto) {
    const entity = this.repository.create(course);
    return this.repository.save(entity);
  }

  decreaseAvailableSeats(course: CourseEntity) {
    course.availableSeats -= 1;
    return this.repository.save(course);
  }
}