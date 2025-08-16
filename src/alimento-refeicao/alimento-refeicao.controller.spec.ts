// src/alimento-refeicao/alimento-refeicao.controller.spec.ts

import { Test, TestingModule } from '@nestjs/testing';
import { AlimentoRefeicaoController } from './alimento-refeicao.controller';
import { AlimentoRefeicaoService } from './alimento-refeicao.service';
import { CreateAlimentoRefeicaoDto } from './dto/create-alimento-refeicao.dto';
import { UpdateAlimentoRefeicaoDto } from './dto/update-alimento-refeicao.dto';

// ✅ Usando jest.fn() para criar o mock do serviço
const mockAlimentoRefeicaoService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  patch: jest.fn(),
  remove: jest.fn(),
};

describe('AlimentoRefeicaoController', () => {
  let controller: AlimentoRefeicaoController;

  const mockAlimentoRefeicao = {
    alimentoId: 1,
    refeicaoId: 1,
    quantidade: 2,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AlimentoRefeicaoController],
      providers: [
        {
          provide: AlimentoRefeicaoService,
          useValue: mockAlimentoRefeicaoService,
        },
      ],
    }).compile();

    controller = module.get<AlimentoRefeicaoController>(
      AlimentoRefeicaoController,
    );
    jest.clearAllMocks();
  });

  // ✅ Testes refatorados para usar Jest e expect
  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create an alimentoRefeicao', async () => {
    const dto: CreateAlimentoRefeicaoDto = {
      alimentoId: 1,
      refeicaoId: 1,
      quantidade: 2,
    };
    mockAlimentoRefeicaoService.create.mockResolvedValue(mockAlimentoRefeicao);

    await expect(controller.create(dto)).resolves.toEqual(mockAlimentoRefeicao);
    expect(mockAlimentoRefeicaoService.create).toHaveBeenCalledWith(dto);
  });

  it('should get all alimentoRefeicoes', async () => {
    mockAlimentoRefeicaoService.findAll.mockResolvedValue([
      mockAlimentoRefeicao,
    ]);
    await expect(controller.findAll()).resolves.toEqual([mockAlimentoRefeicao]);
  });

  it('should get one alimentoRefeicao', async () => {
    mockAlimentoRefeicaoService.findOne.mockResolvedValue(mockAlimentoRefeicao);
    await expect(controller.findOne(1, 1)).resolves.toEqual(
      mockAlimentoRefeicao,
    );
  });

  it('should update an alimentoRefeicao', async () => {
    const updateDto: UpdateAlimentoRefeicaoDto = { quantidade: 5 };
    mockAlimentoRefeicaoService.update.mockResolvedValue({
      ...mockAlimentoRefeicao,
      ...updateDto,
    });

    await expect(controller.update(1, 1, updateDto)).resolves.toEqual({
      ...mockAlimentoRefeicao,
      ...updateDto,
    });
    expect(mockAlimentoRefeicaoService.update).toHaveBeenCalledWith(
      1,
      1,
      updateDto,
    );
  });

  it('should remove an alimentoRefeicao', async () => {
    mockAlimentoRefeicaoService.remove.mockResolvedValue(mockAlimentoRefeicao);
    await expect(controller.remove(1, 1)).resolves.toEqual(
      mockAlimentoRefeicao,
    );
  });
});
