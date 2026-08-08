import { Module } from '@nestjs/common';
import { StudentsService } from './students.service';
import { StudentsController } from './students.controller';
import { StudentRepository } from './students.repository';
import { StudentErrorRepository } from './studentError.repository';

@Module({
  controllers: [StudentsController],
  providers: [StudentsService, {
    provide: 'STUDENT_REPOSITORY',
    useClass: StudentErrorRepository,
  }],
  exports: [StudentsService]
})
export class StudentsModule { }
