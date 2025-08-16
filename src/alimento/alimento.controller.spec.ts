import { Test, TestingModule } from '@nestjs/testing';
import { AlimentoController } from './alimento.controller';
import { AlimentoService } from './alimento.service';
import { CreateAlimentoDto } from './dto/create-alimento.dto';
import { UpdateAlimentoDto } from './dto/update-alimento.dto';

describe('AlimentoController', () => {
  let controller: AlimentoController;
  let service: AlimentoService;

  const mockService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    patch: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AlimentoController],
      providers: [
        {
          provide: AlimentoService,
          useValue: mockService,
        },
      ],
    }).compile();

    controller = module.get<AlimentoController>(AlimentoController);
    service = module.get<AlimentoService>(AlimentoService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a new alimento', async () => {
    const dto: CreateAlimentoDto = {
      nome: 'Ovo',
      calorias: 155,
      categoria: 'Proteína',
    };
    const result = { id: 1, refeicoes: [], ...dto };
    jest.spyOn(service, 'create').mockResolvedValue(result);

    expect(await controller.create(dto)).toEqual(result);
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('should return all alimentos', async () => {
    const result = [
      {
        id: 1,
        nome: 'Ovo',
        calorias: 155,
        categoria: 'Proteína',
        refeicoes: [],
      },
    ];
    jest.spyOn(service, 'findAll').mockResolvedValue(result);

    expect(await controller.findAll()).toEqual(result);
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should return one alimento by id', async () => {
    const result = {
      id: 1,
      nome: 'Ovo',
      calorias: 155,
      categoria: 'Proteína',
      refeicoes: [],
    };
    jest.spyOn(service, 'findOne').mockResolvedValue(result);

    expect(await controller.findOne('1')).toEqual(result);
    expect(service.findOne).toHaveBeenCalledWith(1);
  });

  it('should update an alimento', async () => {
    const dto: UpdateAlimentoDto = {
      nome: 'Ovo Cozido',
      calorias: 150,
      categoria: 'Proteína',
    };

    const result = {
      id: 1,
      nome: 'Ovo Cozido',
      calorias: 150,
      categoria: 'Proteína',
      refeicoes: [],
    };

    jest.spyOn(service, 'update').mockResolvedValue(result);

    expect(await controller.update('1', dto)).toEqual(result);
    expect(service.update).toHaveBeenCalledWith(1, dto);
  });

  it('should patch an alimento', async () => {
    const dto = { calorias: 145 };
    const result = {
      id: 1,
      nome: 'Ovo',
      calorias: 145,
      categoria: 'Proteína',
      refeicoes: [],
    };

    jest.spyOn(service, 'patch').mockResolvedValue(result);

    expect(await controller.patch('1', dto)).toEqual(result);
    expect(service.patch).toHaveBeenCalledWith(1, dto);
  });

  it('should delete an alimento', async () => {
    const result = {
      id: 1,
      nome: 'Ovo',
      calorias: 155,
      categoria: 'Proteína',
      refeicoes: [],
    };

    jest.spyOn(service, 'remove').mockResolvedValue(result);

    expect(await controller.remove('1')).toEqual(result);
    expect(service.remove).toHaveBeenCalledWith(1);
  });
});
