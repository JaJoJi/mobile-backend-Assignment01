import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { courseRepository } from './courses.repository';
import { DataSource } from 'typeorm';
import { CourseEntity } from './entities/course.entity';

@Injectable()
export class CoursesService {
  constructor(
    @Inject('COURSE_REPOSITORY')
    private readonly courseRepository: courseRepository,

    private readonly dataSource: DataSource,
  ) { }
  create(createCourseDto: CreateCourseDto) {
    return this.courseRepository.create(createCourseDto);
  }

  async enroll(courseId: number) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // อ่านข้อมูล + lock
      const course = await queryRunner.manager.findOne(CourseEntity, {
        where: {
          id: courseId,
        },
        lock: {
          mode: 'pessimistic_write',
        },
      });

      if (!course) {
        throw new NotFoundException('Course not found');
      }

      if (course.availableSeats <= 0) {
        throw new BadRequestException('Course is full');
      }

      course.availableSeats -= 1;

      await queryRunner.manager.save(course);

      await queryRunner.commitTransaction();

      return {
        message: 'Enrollment successful',
        availableSeats: course.availableSeats,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  findAll() {
    return this.courseRepository.findAll();
  }

  findOne(id: number) {
    return this.courseRepository.findOne(id);
  }

  update(id: number, updateCourseDto: UpdateCourseDto) {
    return `This action updates a #${id} course`;
  }

  remove(id: number) {
    return `This action removes a #${id} course`;
  }
}
