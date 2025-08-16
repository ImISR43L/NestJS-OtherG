// src/meta-diaria/meta-diaria.service.spec.ts

import { Test, TestingModule } from '@nestjs/testing';
import { MetaDiariaService } from './meta-diaria.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMetaDiariaDto } from './dto/create-meta-diaria.dto';
import { UpdateMetaDiariaDto } from './dto/update-meta-diaria.dto';
import { NotFoundException } from '@nestjs/common';

const mockPrismaService = {
  metaDiaria: {
    create: jest.fn(),
    findMany: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
};

describe('MetaDiariaService', () => {
  let service: MetaDiariaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MetaDiariaService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<MetaDiariaService>(MetaDiariaService);
    jest.clearAllMocks();
  });

  it('should create a meta diaria', async () => {
    const dto: CreateMetaDiariaDto = {
      usuarioId: 1,
      dataMeta: new Date(),
      calDiarias: 2000,
      aguaMl: 3000,
      atingidoPorcentagem: 70,
    };
    const expected = { id: 1, ...dto };
    mockPrismaService.metaDiaria.create.mockResolvedValue(expected);

    await expect(service.create(dto)).resolves.toEqual(expected);
  });

  it('should return all metas diarias', async () => {
    const metas = [{ id: 1 }, { id: 2 }];
    mockPrismaService.metaDiaria.findMany.mockResolvedValue(metas);
    await expect(service.findAll()).resolves.toEqual(metas);
  });

  it('should return a meta diaria by id', async () => {
    const meta = { id: 1 };
    mockPrismaService.metaDiaria.findUnique.mockResolvedValue(meta);
    await expect(service.findOne(1)).resolves.toEqual(meta);
  });

  it('should throw NotFoundException when meta is not found', async () => {
    mockPrismaService.metaDiaria.findUnique.mockResolvedValue(null);
    await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
  });

  it('should update a meta diaria', async () => {
    const dto: UpdateMetaDiariaDto = { calDiarias: 2500 };
    const updated = { id: 1, ...dto };
    jest.spyOn(service, 'findOne').mockResolvedValue({} as any); // Mock the internal call to findOne
    mockPrismaService.metaDiaria.update.mockResolvedValue(updated);

    await expect(service.update(1, dto)).resolves.toEqual(updated);
  });

  it('should delete a meta diaria', async () => {
    const deleted = { id: 1 };
    jest.spyOn(service, 'findOne').mockResolvedValue({} as any); // Mock the internal call to findOne
    mockPrismaService.metaDiaria.delete.mockResolvedValue(deleted);

    await expect(service.remove(1)).resolves.toEqual(deleted);
  });
});
