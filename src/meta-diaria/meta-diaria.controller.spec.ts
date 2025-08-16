// src/meta-diaria/meta-diaria.controller.spec.ts

import { Test, TestingModule } from '@nestjs/testing';
import { MetaDiariaController } from './meta-diaria.controller';
import { MetaDiariaService } from './meta-diaria.service';
import { CreateMetaDiariaDto } from './dto/create-meta-diaria.dto';
import { UpdateMetaDiariaDto } from './dto/update-meta-diaria.dto';

const mockMetaDiariaService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
};

describe('MetaDiariaController', () => {
  let controller: MetaDiariaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MetaDiariaController],
      providers: [
        { provide: MetaDiariaService, useValue: mockMetaDiariaService },
      ],
    }).compile();

    controller = module.get<MetaDiariaController>(MetaDiariaController);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a metaDiaria', async () => {
    const dto: CreateMetaDiariaDto = {
      usuarioId: 1,
      dataMeta: new Date(),
      calDiarias: 2000,
      aguaMl: 3000,
      atingidoPorcentagem: 80,
    };
    const created = { id: 1, ...dto };
    mockMetaDiariaService.create.mockResolvedValue(created);

    const result = await controller.create(dto);
    expect(result).toEqual(created);
    expect(mockMetaDiariaService.create).toHaveBeenCalledWith(dto);
  });

  it('should return all metaDiarias', async () => {
    const list = [{ id: 1 }, { id: 2 }];
    mockMetaDiariaService.findAll.mockResolvedValue(list);

    const result = await controller.findAll();
    expect(result).toEqual(list);
  });

  it('should return one metaDiaria by id', async () => {
    const meta = { id: 1 };
    mockMetaDiariaService.findOne.mockResolvedValue(meta);

    const result = await controller.findOne('1');
    expect(result).toEqual(meta);
  });

  it('should update a metaDiaria', async () => {
    const dto: UpdateMetaDiariaDto = { calDiarias: 2200 };
    const updated = { id: 1, ...dto };
    mockMetaDiariaService.update.mockResolvedValue(updated);

    const result = await controller.update('1', dto);
    expect(result).toEqual(updated);
  });

  it('should delete a metaDiaria', async () => {
    const removed = { id: 1 };
    mockMetaDiariaService.remove.mockResolvedValue(removed);

    const result = await controller.remove('1');
    expect(result).toEqual(removed);
  });
});
