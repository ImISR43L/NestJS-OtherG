// src/auth/auth.service.spec.ts

import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

// Mock das dependências
const mockPrismaService = {
  usuario: {
    findUnique: jest.fn(),
    create: jest.fn(),
  },
};

const mockJwtService = {
  sign: jest.fn(),
};

// Mock da biblioteca bcrypt
jest.mock('bcrypt', () => ({
  hash: jest.fn(),
  compare: jest.fn(),
}));

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('register', () => {
    const registerDto = {
      nome: 'New User',
      email: 'new@test.com',
      senha: 'password123',
      dataNasc: new Date('1995-01-01'),
      peso: 80,
      altura: 180,
      objetivo: 'Ficar forte',
      telefone: '21999999999',
    };

    it('should create a new user and return it without the password', async () => {
      mockPrismaService.usuario.findUnique.mockResolvedValue(null);
      // ✅ ALTERAÇÃO: Fazendo o cast do tipo diretamente aqui
      (bcrypt.hash as jest.Mock).mockResolvedValue('hashedPassword');

      const expectedUser = { id: 2, ...registerDto };
      mockPrismaService.usuario.create.mockResolvedValue(expectedUser);

      const result = await service.register(registerDto);
      const { senha, ...userWithoutPassword } = expectedUser;

      expect(result).toEqual(userWithoutPassword);
    });

    it('should throw a ConflictException if email already exists', async () => {
      mockPrismaService.usuario.findUnique.mockResolvedValue({ id: 1 });
      await expect(service.register(registerDto)).rejects.toThrow(
        ConflictException,
      );
    });
  });

  describe('validateUser', () => {
    const mockUser = { id: 1, email: 'test@test.com', senha: 'hashedPassword' };

    it('should return user data without password if credentials are valid', async () => {
      mockPrismaService.usuario.findUnique.mockResolvedValue(mockUser);
      // ✅ ALTERAÇÃO: Fazendo o cast do tipo diretamente aqui
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);

      const result = await service.validateUser('test@test.com', 'password');
      const { senha, ...expectedResult } = mockUser;

      expect(result).toEqual(expectedResult);
    });

    it('should return null if password does not match', async () => {
      mockPrismaService.usuario.findUnique.mockResolvedValue(mockUser);
      // ✅ ALTERAÇÃO: Fazendo o cast do tipo diretamente aqui
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await expect(
        service.validateUser('test@test.com', 'wrongpassword'),
      ).resolves.toBeNull();
    });
  });
});
