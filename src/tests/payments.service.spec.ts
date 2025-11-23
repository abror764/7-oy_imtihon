import { Test, TestingModule } from '@nestjs/testing';
import { PaymentsService } from '../payments/payments.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Payment } from '../payments/payment.entity';
import { Student } from '../students/student.entity';
import { Group } from '../groups/group.entity';
describe('PaymentsService', () => {
  let service: PaymentsService;
  const repoMock = { create: jest.fn(), save: jest.fn(), findAndCount: jest.fn().mockResolvedValue([[], 0]) };
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({ providers: [PaymentsService, { provide: getRepositoryToken(Payment), useValue: repoMock }, { provide: getRepositoryToken(Student), useValue: {} }, { provide: getRepositoryToken(Group), useValue: {} }] }).compile();
    service = module.get<PaymentsService>(PaymentsService);
  });
  it('should return empty list', async () => {
    const res = await service.findAll({ page: 1, limit: 10 });
    expect(res.total).toBe(0);
  });
});