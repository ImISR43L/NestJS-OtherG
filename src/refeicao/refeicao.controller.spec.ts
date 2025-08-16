import { Test, TestingModule } from '@nestjs/testing';
import { RefeicaoController } from './refeicao.controller';
import { RefeicaoService } from './refeicao.service';
import { CreateRefeicaoDto } from './dto/CreateRefeicaoDto';
import { UpdateRefeicaoDto } from './dto/UpdateRefeicao.Dto';

// Mock do serviço para isolar o controller
const mockRefeicaoService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
  patch: jest.fn(), // Adicionado para cobrir todos os métodos
};

describe('RefeicaoController', () => {
  let controller: RefeicaoController;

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
      controllers: [RefeicaoController],
      providers: [
        {
          provide: RefeicaoService,
          useValue: mockRefeicaoService,
        },
      ],
    }).compile();

    controller = module.get<RefeicaoController>(RefeicaoController);
    jest.clearAllMocks(); // Limpa os mocks antes de cada teste
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a refeicao', async () => {
    const dto: CreateRefeicaoDto = {
      usuarioId: 1,
      tipoRefeicao: 'Almoço',
      hora: new Date().toISOString(),
      descricao: 'Arroz, feijão e carne',
      fomeNivel: 3,
      satisfacaoNivel: 4,
      alimentos: [],
    };
    mockRefeicaoService.create.mockResolvedValue(mockRefeicao);

    await expect(controller.create(dto)).resolves.toEqual(mockRefeicao);
    expect(mockRefeicaoService.create).toHaveBeenCalledWith(dto);
  });

  it('should get all refeicoes', async () => {
    mockRefeicaoService.findAll.mockResolvedValue([mockRefeicao]);
    await expect(controller.findAll()).resolves.toEqual([mockRefeicao]);
  });

  it('should get one refeicao', async () => {
    mockRefeicaoService.findOne.mockResolvedValue(mockRefeicao);
    await expect(controller.findOne(1)).resolves.toEqual(mockRefeicao);
  });

  it('should update a refeicao', async () => {
    const updateDto: UpdateRefeicaoDto = {
      descricao: 'Feijoada',
      fomeNivel: 4,
    };
    mockRefeicaoService.update.mockResolvedValue(mockRefeicao);

    await expect(controller.update(1, updateDto)).resolves.toEqual(
      mockRefeicao,
    );
    expect(mockRefeicaoService.update).toHaveBeenCalledWith(1, updateDto);
  });

  it('should remove a refeicao', async () => {
    mockRefeicaoService.remove.mockResolvedValue(mockRefeicao);
    await expect(controller.remove(1)).resolves.toEqual(mockRefeicao);
  });
});
