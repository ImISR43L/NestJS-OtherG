import { Test, TestingModule } from '@nestjs/testing';
import { UsuarioController } from '../src/usuario/usuario.controller';
import { UsuarioService } from '../src/usuario/usuario.service';
import { CreateUsuarioDto } from '../src/usuario/dto/create-usuario.dto';
import { UpdateUsuarioDto } from '../src/usuario/dto/update-usuario.dto';

describe('UsuarioController', () => {
  let controller: UsuarioController;
  let service: UsuarioService;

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
      controllers: [UsuarioController],
      providers: [{ provide: UsuarioService, useValue: mockService }],
    }).compile();

    controller = module.get<UsuarioController>(UsuarioController);
    service = module.get<UsuarioService>(UsuarioService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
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
    const result = { id: 1, ...dto };
    mockService.create.mockResolvedValue(result);

    expect(await controller.create(dto)).toEqual(result);
    expect(mockService.create).toHaveBeenCalledWith(dto);
  });

  it('should return all usuarios', async () => {
    const result = [{ id: 1, nome: 'Guilherme' }];
    mockService.findAll.mockResolvedValue(result);

    expect(await controller.findAll()).toEqual(result);
    expect(mockService.findAll).toHaveBeenCalled();
  });

  it('should return one usuario by id', async () => {
    const result = { id: 1, nome: 'Guilherme' };
    mockService.findOne.mockResolvedValue(result);

    expect(await controller.findOne('1')).toEqual(result);
    expect(mockService.findOne).toHaveBeenCalledWith(1);
  });

  it('should update a usuario', async () => {
    const dto: UpdateUsuarioDto = { nome: 'Gui Atualizado' };
    const result = { id: 1, nome: 'Gui Atualizado' };
    mockService.update.mockResolvedValue(result);

    expect(await controller.update('1', dto)).toEqual(result);
    expect(mockService.update).toHaveBeenCalledWith(1, dto);
  });

  it('should patch a usuario', async () => {
    const dto: Partial<UpdateUsuarioDto> = { peso: 80 };
    const result = { id: 1, peso: 80 };
    mockService.update.mockResolvedValue(result);
    const response = await controller.partialUpdate('1', dto);

    expect(response).toEqual(result);
    expect(mockService.update).toHaveBeenCalledWith(1, dto);
  });

  it('should remove a usuario', async () => {
    const result = { id: 1, nome: 'Guilherme' };
    mockService.remove.mockResolvedValue(result);

    expect(await controller.remove('1')).toEqual(result);
    expect(mockService.remove).toHaveBeenCalledWith(1);
  });
});
