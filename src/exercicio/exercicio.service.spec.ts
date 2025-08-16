// src/exercicio/exercicio.service.spec.ts

import { Test, TestingModule } from '@nestjs/testing';
import { ExercicioService } from './exercicio.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';
import { CreateExercicioDto } from './dto/create-exercicio.dto';
import { UpdateExercicioDto } from './dto/update-exercicio.dto';

const mockPrismaService = {
  exercicio: {
    create: jest.fn(),
    findMany: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
};

describe('ExercicioService', () => {
  let service: ExercicioService;

  const mockExercicio = {
    id: 1,
    usuarioId: 1,
    tipo: 'Corrida',
    hora: new Date(),
    duracaoMin: 30,
    caloriasGastas: 250,
    intensidade: 'Moderada',
    equipamento: 'Tênis',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExercicioService,
        {
          // ✅ CORREÇÃO: Usando a classe como token de injeção
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<ExercicioService>(ExercicioService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create an exercicio', async () => {
    const dto: CreateExercicioDto = {
      usuarioId: 1,
      tipo: 'Corrida',
      duracaoMin: 30,
      caloriasGastas: 250,
      intensidade: 'Moderada',
      equipamento: 'Tênis',
    };
    mockPrismaService.exercicio.create.mockResolvedValue(mockExercicio);
    await expect(service.create(dto)).resolves.toEqual(mockExercicio);
  });

  it('should return all exercicios', async () => {
    mockPrismaService.exercicio.findMany.mockResolvedValue([mockExercicio]);
    await expect(service.findAll()).resolves.toEqual([mockExercicio]);
  });

  it('should return one exercicio', async () => {
    mockPrismaService.exercicio.findUnique.mockResolvedValue(mockExercicio);
    await expect(service.findOne(1)).resolves.toEqual(mockExercicio);
  });

  it('should throw NotFoundException if exercicio not found', async () => {
    mockPrismaService.exercicio.findUnique.mockResolvedValue(null);
    await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
  });

  it('should update an exercicio', async () => {
    const updateDto: UpdateExercicioDto = { tipo: 'Caminhada', duracaoMin: 45 };
    const spy = jest
      .spyOn(service, 'findOne')
      .mockResolvedValue(mockExercicio as any);
    mockPrismaService.exercicio.update.mockResolvedValue({
      ...mockExercicio,
      ...updateDto,
    });

    await expect(service.update(1, updateDto)).resolves.toEqual({
      ...mockExercicio,
      ...updateDto,
    });
    expect(spy).toHaveBeenCalledWith(1);
  });

  it('should remove an exercicio', async () => {
    const spy = jest
      .spyOn(service, 'findOne')
      .mockResolvedValue(mockExercicio as any);
    mockPrismaService.exercicio.delete.mockResolvedValue(mockExercicio);

    await expect(service.remove(1)).resolves.toEqual(mockExercicio);
    expect(spy).toHaveBeenCalledWith(1);
  });
});
