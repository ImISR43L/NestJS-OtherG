import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRefeicaoDto } from './dto/CreateRefeicaoDto';
import { UpdateRefeicaoDto } from './dto/UpdateRefeicao.Dto';

@Injectable()
export class RefeicaoService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateRefeicaoDto) {
    // Extraio usuarioId para usar no connect e resto dos campos no data
    const { usuarioId, ...rest } = dto;

    return this.prisma.refeicao.create({
      data: {
        ...rest,
        usuario: { connect: { id: usuarioId } },
      },
      include: { usuario: true, alimentos: true },
    });
  }

  async findAll() {
    return this.prisma.refeicao.findMany({
      include: { usuario: true, alimentos: true },
    });
  }

  async findOne(id: number) {
    const refeicao = await this.prisma.refeicao.findUnique({
      where: { id },
      include: { usuario: true, alimentos: true },
    });

    if (!refeicao) throw new NotFoundException('Refeição não encontrada');
    return refeicao;
  }

  async update(id: number, dto: UpdateRefeicaoDto) {
    await this.findOne(id);

    const { usuarioId, ...rest } = dto;

    const data = {
      ...rest,
      ...(usuarioId ? { usuario: { connect: { id: usuarioId } } } : {}),
    };

    return this.prisma.refeicao.update({
      where: { id },
      data,
      include: { usuario: true, alimentos: true },
    });
  }

  async patch(id: number, dto: Partial<UpdateRefeicaoDto>) {
    await this.findOne(id);

    const { usuarioId, ...rest } = dto;

    const data = {
      ...rest,
      ...(usuarioId ? { usuario: { connect: { id: usuarioId } } } : {}),
    };

    return this.prisma.refeicao.update({
      where: { id },
      data,
      include: { usuario: true, alimentos: true },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.refeicao.delete({
      where: { id },
    });
  }
}
