import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMetaDiariaDto } from './dto/create-meta-diaria.dto';
import { UpdateMetaDiariaDto } from './dto/update-meta-diaria.dto';

@Injectable()
export class MetaDiariaService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateMetaDiariaDto) {
    const { usuarioId, ...rest } = dto;

    return this.prisma.metaDiaria.create({
      data: {
        ...rest,
        usuario: { connect: { id: usuarioId } },
      },
    });
  }

  findAll() {
    return this.prisma.metaDiaria.findMany({
      include: { usuario: true },
    });
  }

  async findOne(id: number) {
    const meta = await this.prisma.metaDiaria.findUnique({
      where: { id },
      include: { usuario: true },
    });

    if (!meta) throw new NotFoundException('Meta não encontrada');
    return meta;
  }

  async update(id: number, dto: Partial<UpdateMetaDiariaDto>) {
    await this.findOne(id); // Lança erro se não encontrar
    return this.prisma.metaDiaria.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.metaDiaria.delete({
      where: { id },
    });
  }
}
