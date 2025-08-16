// src/usuario/usuario.controller.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { UsuarioController } from './usuario.controller';
import { UsuarioService } from './usuario.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

const mockUsuarioService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
};

describe('UsuarioController', () => {
  let controller: UsuarioController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsuarioController],
      providers: [
        {
          provide: UsuarioService,
          useValue: mockUsuarioService,
        },
      ],
    }).compile();

    controller = module.get<UsuarioController>(UsuarioController);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a user', async () => {
      const createDto: CreateUsuarioDto = {
        nome: 'Teste',
        email: 'teste@email.com',
        senha: '123',
        dataNasc: new Date('1990-01-01'),
        peso: 70,
        altura: 170,
        objetivo: 'Ganhar peso',
        telefone: '123456789',
      };
      const expectedResult = { id: 1, ...createDto };

      mockUsuarioService.create.mockResolvedValue(expectedResult);

      const result = await controller.create(createDto);
      expect(result).toEqual(expectedResult);
      expect(mockUsuarioService.create).toHaveBeenCalledWith(createDto);
    });
  });

  describe('findAll', () => {
    it('should return an array of users', async () => {
      const expectedResult = [{ id: 1, nome: 'Teste' }];
      mockUsuarioService.findAll.mockResolvedValue(expectedResult);

      const result = await controller.findAll();
      expect(result).toEqual(expectedResult);
      expect(mockUsuarioService.findAll).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a single user', async () => {
      const expectedResult = { id: 1, nome: 'Teste' };
      mockUsuarioService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.findOne('1');
      expect(result).toEqual(expectedResult);
      expect(mockUsuarioService.findOne).toHaveBeenCalledWith(1);
    });
  });

  describe('update', () => {
    it('should update a user', async () => {
      const updateDto: UpdateUsuarioDto = { nome: 'Teste Atualizado' };
      const expectedResult = { id: 1, ...updateDto };

      mockUsuarioService.update.mockResolvedValue(expectedResult);

      const result = await controller.update('1', updateDto);
      expect(result).toEqual(expectedResult);
      expect(mockUsuarioService.update).toHaveBeenCalledWith(1, updateDto);
    });
  });

  describe('remove', () => {
    it('should remove a user', async () => {
      const expectedResult = { id: 1, nome: 'Teste' };
      mockUsuarioService.remove.mockResolvedValue(expectedResult);

      const result = await controller.remove('1');
      expect(result).toEqual(expectedResult);
      expect(mockUsuarioService.remove).toHaveBeenCalledWith(1);
    });
  });
});
