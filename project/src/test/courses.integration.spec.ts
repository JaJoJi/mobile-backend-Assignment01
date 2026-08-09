import { Test, TestingModule } from '@nestjs/testing';
import { TypeOrmModule, getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { courseRepository } from '../courses/courses.repository';
import { CoursesService } from '../courses/courses.service';
import { CourseEntity } from '../courses/entities/course.entity';

describe('Courses Integration Test', () => {
  let service: CoursesService;
  let repository: Repository<CourseEntity>;

  beforeAll(async () => {
    const module: TestingModule =
      await Test.createTestingModule({
        imports: [
          TypeOrmModule.forRoot({
            type: 'postgres',
            host: 'localhost',
            port: 5432,
            username: 'postgres',
            password: 'postgres',
            database: 'students_test',
            entities: [CourseEntity],
            synchronize: true,
          }),

          TypeOrmModule.forFeature([CourseEntity]),
        ],

        providers: [
          CoursesService,

          {
            provide: 'COURSE_REPOSITORY',
            useClass: courseRepository,
          },
        ],
      }).compile();

    service = module.get<CoursesService>(CoursesService);

    repository = module.get<Repository<CourseEntity>>(
      getRepositoryToken(CourseEntity),
    );
  });

  it('should enroll and decrease available seats', async () => {
    // 1. สร้าง course จริงใน PostgreSQL
    const course = repository.create({
      name: 'Integration Test Course',
      availableSeats: 1,
    });

    const savedCourse = await repository.save(course);

    // 2. เรียก Service จริง
    const result = await service.enroll(savedCourse.id);

    // 3. ตรวจ response
    expect(result.message).toBe('Enrollment successful');
    expect(result.availableSeats).toBe(0);

    // 4. อ่านข้อมูลจาก PostgreSQL จริงอีกครั้ง
    const updatedCourse = await repository.findOne({
      where: {
        id: savedCourse.id,
      },
    });

    // 5. ตรวจว่าฐานข้อมูลถูกเปลี่ยนจริง
    expect(updatedCourse).not.toBeNull();
    expect(updatedCourse!.availableSeats).toBe(0);
  });
});