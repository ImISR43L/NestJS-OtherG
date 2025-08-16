// src/exercicio/exercicio.controller.spec.ts

import { Test, TestingModule } from '@nestjs/testing';
import { ExercicioController } from './exercicio.controller';
import { ExercicioService } from './exercicio.service';

const mockExercicioService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  patch: jest.fn(),
  remove: jest.fn(),
};

describe('ExercicioController', () => {
  let controller: ExercicioController;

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
      controllers: [ExercicioController],
      providers: [
        {
          provide: ExercicioService,
          useValue: mockExercicioService,
        },
      ],
    }).compile();

    controller = module.get<ExercicioController>(ExercicioController);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create an exercicio', async () => {
    const dto = {
      usuarioId: 1,
      tipo: 'Corrida',
      duracaoMin: 30,
      caloriasGastas: 250,
      intensidade: 'Moderada',
      equipamento: 'Tênis',
    };
    mockExercicioService.create.mockResolvedValue(mockExercicio);
    await expect(controller.create(dto)).resolves.toEqual(mockExercicio);
  });

  it('should return all exercicios', async () => {
    mockExercicioService.findAll.mockResolvedValue([mockExercicio]);
    await expect(controller.findAll()).resolves.toEqual([mockExercicio]);
  });

  it('should return one exercicio', async () => {
    mockExercicioService.findOne.mockResolvedValue(mockExercicio);
    await expect(controller.findOne(1)).resolves.toEqual(mockExercicio);
  });

  it('should update an exercicio', async () => {
    const dto = { tipo: 'Caminhada', duracaoMin: 45 };
    mockExercicioService.update.mockResolvedValue(mockExercicio);
    await expect(controller.update(1, dto)).resolves.toEqual(mockExercicio);
  });

  it('should remove an exercicio', async () => {
    mockExercicioService.remove.mockResolvedValue(mockExercicio);
    await expect(controller.remove(1)).resolves.toEqual(mockExercicio);
  });
});
