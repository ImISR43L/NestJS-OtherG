import { Test, TestingModule } from '@nestjs/testing';
import { UsuarioService } from './usuario.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

// Mock completo do PrismaService para evitar erros de tipo
const mockPrismaService = {
  usuario: {
    create: jest.fn(),
    findMany: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
};

describe('UsuarioService', () => {
  let service: UsuarioService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsuarioService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<UsuarioService>(UsuarioService);
    prisma = module.get<PrismaService>(PrismaService);

    // Limpa todos os mocks antes de cada teste para garantir a independência dos testes
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    // Agora o `expect` é o do Jest, que retorna um objeto com os matchers
    expect(service).toBeDefined();
  });

  it('should create a usuario', async () => {
    const dto: CreateUsuarioDto = {
      nome: 'Guilherme',
      email: 'gui@email.com',
      senha: 'senha123',
      dataNasc: new Date('2000-01-01'),
      peso: 75,
      altura: 180,
      objetivo: 'Emagrecer',
      telefone: '11999999999',
    };
    const expectedResult = { id: 1, ...dto };

    // Configura o mock para retornar o valor esperado
    mockPrismaService.usuario.create.mockResolvedValue(expectedResult);

    // Chama o método do serviço
    const result = await service.create(dto);

    // Verifica se o resultado é o esperado
    expect(result).toEqual(expectedResult);

    // Verifica se o método do Prisma foi chamado com os argumentos corretos
    expect(mockPrismaService.usuario.create).toHaveBeenCalledWith({
      data: dto,
    });
  });

  it('should find all usuarios', async () => {
    const expectedResult = [
      { id: 1, nome: 'Guilherme', email: 'gui@email.com' },
    ];
    mockPrismaService.usuario.findMany.mockResolvedValue(expectedResult);

    await expect(service.findAll()).resolves.toEqual(expectedResult);
    expect(mockPrismaService.usuario.findMany).toHaveBeenCalled();
  });

  it('should find one usuario', async () => {
    const expectedResult = { id: 1, nome: 'Guilherme' };
    mockPrismaService.usuario.findUnique.mockResolvedValue(expectedResult);

    await expect(service.findOne(1)).resolves.toEqual(expectedResult);
    expect(mockPrismaService.usuario.findUnique).toHaveBeenCalledWith({
      where: { id: 1 },
      // Adicione o include se o seu método de serviço o utilizar
      include: {
        metasDiarias: true,
        refeicoes: {
          include: {
            alimentos: {
              include: {
                alimento: true,
              },
            },
          },
        },
        exercicios: true,
      },
    });
  });

  it('should update a usuario', async () => {
    const dto: UpdateUsuarioDto = { nome: 'Gui Atualizado' };
    const expectedResult = { id: 1, nome: 'Gui Atualizado' };
    mockPrismaService.usuario.update.mockResolvedValue(expectedResult);

    await expect(service.update(1, dto)).resolves.toEqual(expectedResult);
    expect(mockPrismaService.usuario.update).toHaveBeenCalledWith({
      where: { id: 1 },
      data: dto,
    });
  });

  it('should remove a usuario', async () => {
    const expectedResult = { id: 1, nome: 'Guilherme' };
    mockPrismaService.usuario.delete.mockResolvedValue(expectedResult);

    await expect(service.remove(1)).resolves.toEqual(expectedResult);
    expect(mockPrismaService.usuario.delete).toHaveBeenCalledWith({
      where: { id: 1 },
    });
  });
});
