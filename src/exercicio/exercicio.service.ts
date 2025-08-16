import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExercicioDto } from './dto/create-exercicio.dto';
import { UpdateExercicioDto } from './dto/update-exercicio.dto';

@Injectable()
export class ExercicioService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateExercicioDto) {
    return this.prisma.exercicio.create({ data: dto });
  }

  async findAll() {
    return this.prisma.exercicio.findMany({
      include: { usuario: true },
    });
  }

  async findOne(id: number) {
    const exercicio = await this.prisma.exercicio.findUnique({
      where: { id },
      include: { usuario: true },
    });

    if (!exercicio) {
      throw new NotFoundException('Exercício não encontrado');
    }

    return exercicio;
  }

  async update(id: number, dto: UpdateExercicioDto) {
    await this.findOne(id);
    return this.prisma.exercicio.update({
      where: { id },
      data: dto,
    });
  }

  async patch(id: number, dto: Partial<UpdateExercicioDto>) {
    await this.findOne(id);
    return this.prisma.exercicio.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.exercicio.delete({
      where: { id },
    });
  }
}
