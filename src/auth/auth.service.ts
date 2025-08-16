// src/auth/auth.service.ts
import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  // CADASTRO
  async register(data: {
    nome: string;
    email: string;
    senha: string;
    dataNasc: Date;
    peso: number;
    altura: number;
    objetivo: string;
    telefone: string;
  }) {
    const existingUser = await this.prisma.usuario.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new ConflictException('E-mail já cadastrado');
    }

    const hashedPassword = await bcrypt.hash(data.senha, 10);

    const novoUsuario = await this.prisma.usuario.create({
      data: {
        nome: data.nome,
        email: data.email,
        senha: hashedPassword,
        dataNasc: new Date(data.dataNasc),
        peso: data.peso,
        altura: data.altura,
        objetivo: data.objetivo,
        telefone: data.telefone,
      },
    });

    const { senha, ...userWithoutSenha } = novoUsuario;
    return userWithoutSenha;
  }

  // LOGIN
  async login(email: string, senha: string) {
    const user = await this.prisma.usuario.findUnique({ where: { email } });

    if (!user || !(await bcrypt.compare(senha, user.senha))) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const payload = { sub: user.id, email: user.email };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  // USADO PELO STRATEGY
  async validateUser(email: string, senha: string) {
    const user = await this.prisma.usuario.findUnique({ where: { email } });

    if (user && (await bcrypt.compare(senha, user.senha))) {
      const { senha, ...rest } = user;
      return rest;
    }

    return null;
  }
}
