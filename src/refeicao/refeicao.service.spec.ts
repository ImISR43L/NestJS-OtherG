// src/refeicao/refeicao.service.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { RefeicaoService } from './refeicao.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRefeicaoDto } from './dto/CreateRefeicaoDto';
import { UpdateRefeicaoDto } from './dto/UpdateRefeicao.Dto';

// Mock do PrismaClient
const mockPrismaService = {
  refeicao: {
    create: jest.fn(),
    findMany: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
};

describe('RefeicaoService', () => {
  let service: RefeicaoService;
  let prisma: PrismaService;

  const mockRefeicao = {
    id: 1,
    usuarioId: 1,
    tipoRefeicao: 'Almoço',
    hora: new Date(),
    descricao: 'Arroz, feijão e carne',
    fomeNivel: 3,
    satisfacaoNivel: 4,
    alimentos: [],
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RefeicaoService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<RefeicaoService>(RefeicaoService);
    prisma = module.get<PrismaService>(PrismaService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a refeicao', async () => {
    const createDto: CreateRefeicaoDto = {
      usuarioId: 1,
      tipoRefeicao: 'Almoço',
      hora: new Date().toISOString(),
      descricao: 'Arroz, feijão e carne',
      fomeNivel: 3,
      satisfacaoNivel: 4,
      alimentos: [],
    };

    // Configura o mock para o teste
    mockPrismaService.refeicao.create.mockResolvedValue(mockRefeicao);

    const result = await service.create(createDto);

    expect(result).toEqual(mockRefeicao);
    expect(prisma.refeicao.create).toHaveBeenCalledWith({
      data: {
        tipoRefeicao: createDto.tipoRefeicao,
        hora: createDto.hora,
        descricao: createDto.descricao,
        fomeNivel: createDto.fomeNivel,
        satisfacaoNivel: createDto.satisfacaoNivel,
        alimentos: createDto.alimentos,
        usuario: { connect: { id: createDto.usuarioId } },
      },
      include: { usuario: true, alimentos: true },
    });
  });

  it('should return all refeicoes', async () => {
    mockPrismaService.refeicao.findMany.mockResolvedValue([mockRefeicao]);
    await expect(service.findAll()).resolves.toEqual([mockRefeicao]);
    expect(prisma.refeicao.findMany).toHaveBeenCalled();
  });

  it('should return one refeicao', async () => {
    mockPrismaService.refeicao.findUnique.mockResolvedValue(mockRefeicao);
    await expect(service.findOne(1)).resolves.toEqual(mockRefeicao);
    expect(prisma.refeicao.findUnique).toHaveBeenCalledWith({
      where: { id: 1 },
      include: { usuario: true, alimentos: true },
    });
  });

  it('should update a refeicao', async () => {
    const updateDto: UpdateRefeicaoDto = {
      descricao: 'Feijoada',
      fomeNivel: 4,
    };
    const updatedRefeicao = { ...mockRefeicao, ...updateDto };

    // ✅ CORREÇÃO: Criamos um spy no método findOne do próprio serviço
    const findOneSpy = jest
      .spyOn(service, 'findOne')
      .mockResolvedValue(mockRefeicao as any);

    mockPrismaService.refeicao.update.mockResolvedValue(updatedRefeicao);

    const result = await service.update(1, updateDto);

    expect(result).toEqual(updatedRefeicao);
    // Verificamos se o spy foi chamado
    expect(findOneSpy).toHaveBeenCalledWith(1);
    expect(prisma.refeicao.update).toHaveBeenCalled();
  });

  it('should remove a refeicao', async () => {
    // ✅ CORREÇÃO: Criamos um spy no método findOne do próprio serviço
    const findOneSpy = jest
      .spyOn(service, 'findOne')
      .mockResolvedValue(mockRefeicao as any);
    mockPrismaService.refeicao.delete.mockResolvedValue(mockRefeicao);

    await expect(service.remove(1)).resolves.toEqual(mockRefeicao);
    // Verificamos se o spy foi chamado
    expect(findOneSpy).toHaveBeenCalledWith(1);
    expect(prisma.refeicao.delete).toHaveBeenCalledWith({ where: { id: 1 } });
  });
});
