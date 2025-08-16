import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAlimentoDto } from './dto/create-alimento.dto';
import { UpdateAlimentoDto } from './dto/update-alimento.dto';

@Injectable()
export class AlimentoService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateAlimentoDto) {
    return this.prisma.alimento.create({ data: dto });
  }

  async findAll() {
    return this.prisma.alimento.findMany({ include: { refeicoes: true } });
  }

  async findOne(id: number) {
    const alimento = await this.prisma.alimento.findUnique({
      where: { id },
      include: { refeicoes: true },
    });

    if (!alimento) throw new NotFoundException('Alimento não encontrado');
    return alimento;
  }

  async update(id: number, dto: UpdateAlimentoDto) {
    await this.findOne(id);
    return this.prisma.alimento.update({
      where: { id },
      data: dto,
    });
  }

  async patch(id: number, dto: Partial<UpdateAlimentoDto>) {
    await this.findOne(id);
    return this.prisma.alimento.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.alimento.delete({ where: { id } });
  }
}
