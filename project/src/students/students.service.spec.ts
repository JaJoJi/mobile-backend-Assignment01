import { Test, TestingModule } from '@nestjs/testing';
import { StudentsService } from './students.service';

describe('StudentService', () => {
  let service: StudentsService;

  const mockRepository = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StudentsService,
        {
          provide: 'STUDENT_REPOSITORY',
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<StudentsService>(StudentsService);
  });

  it('should return all students', () => {
    const students = [
      { id: 1, name: 'John', email: 'john@example.com' },
      { id: 2, name: 'Alice', email: 'alice@example.com' },
    ];

    mockRepository.findAll.mockReturnValue(students);

    const result = service.findAll();

    expect(mockRepository.findAll).toHaveBeenCalled();
    expect(result).toEqual(students);
  });
});