import { Module } from '@nestjs/common';
import { StudentsService } from './students.service';
import { StudentsController } from './students.controller';
import { studentRepository } from './students.repository';
import { StudentErrorRepository } from './studentError.repository';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';
import { StudentEntity } from './entities/student.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([StudentEntity])
  ],
  controllers: [StudentsController],
  providers: [StudentsService, {
    provide: 'STUDENT_REPOSITORY',
    useClass: studentRepository,
  }],
  exports: [StudentsService]
})
export class StudentsModule { }
