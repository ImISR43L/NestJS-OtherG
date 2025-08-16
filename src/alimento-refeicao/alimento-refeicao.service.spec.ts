// src/alimento-refeicao/alimento-refeicao.service.spec.ts

import { Test, TestingModule } from '@nestjs/testing';
import { AlimentoRefeicaoService } from './alimento-refeicao.service';
import { PrismaService } from '../prisma/prisma.service'; // ✅ CAMINHO CORRIGIDO
import { CreateAlimentoRefeicaoDto } from './dto/create-alimento-refeicao.dto';
import { UpdateAlimentoRefeicaoDto } from './dto/update-alimento-refeicao.dto';

// Mock do PrismaClient
const mockPrismaService = {
  alimentoRefeicao: {
    create: jest.fn(),
    findMany: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
};

describe('AlimentoRefeicaoService', () => {
  let service: AlimentoRefeicaoService;

  const mockAlimentoRefeicao = {
    alimentoId: 1,
    refeicaoId: 1,
    quantidade: 2,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AlimentoRefeicaoService,
        {
          provide: PrismaService, // ✅ Usando a classe como token
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<AlimentoRefeicaoService>(AlimentoRefeicaoService);
    jest.clearAllMocks();
  });

  // ✅ Testes refatorados para usar Jest
  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create an alimentoRefeicao', async () => {
    const createDto: CreateAlimentoRefeicaoDto = {
      alimentoId: 1,
      refeicaoId: 1,
      quantidade: 2,
    };
    mockPrismaService.alimentoRefeicao.create.mockResolvedValue(
      mockAlimentoRefeicao,
    );
    await expect(service.create(createDto)).resolves.toEqual(
      mockAlimentoRefeicao,
    );
  });

  it('should return all alimentoRefeicoes', async () => {
    mockPrismaService.alimentoRefeicao.findMany.mockResolvedValue([
      mockAlimentoRefeicao,
    ]);
    await expect(service.findAll()).resolves.toEqual([mockAlimentoRefeicao]);
  });

  it('should return one alimentoRefeicao', async () => {
    mockPrismaService.alimentoRefeicao.findUnique.mockResolvedValue(
      mockAlimentoRefeicao,
    );
    await expect(service.findOne(1, 1)).resolves.toEqual(mockAlimentoRefeicao);
  });

  it('should update an alimentoRefeicao', async () => {
    const updateDto: UpdateAlimentoRefeicaoDto = { quantidade: 5 };
    const updated = { ...mockAlimentoRefeicao, ...updateDto };
    mockPrismaService.alimentoRefeicao.update.mockResolvedValue(updated);
    await expect(service.update(1, 1, updateDto)).resolves.toEqual(updated);
  });

  it('should remove an alimentoRefeicao', async () => {
    mockPrismaService.alimentoRefeicao.delete.mockResolvedValue(
      mockAlimentoRefeicao,
    );
    await expect(service.remove(1, 1)).resolves.toEqual(mockAlimentoRefeicao);
  });
});
