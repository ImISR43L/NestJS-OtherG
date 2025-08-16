import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAlimentoRefeicaoDto } from './dto/create-alimento-refeicao.dto';
import { UpdateAlimentoRefeicaoDto } from './dto/update-alimento-refeicao.dto';

@Injectable()
export class AlimentoRefeicaoService {
  patch(
    alimentoId: number,
    refeicaoId: number,
    dto: Partial<UpdateAlimentoRefeicaoDto>,
  ) {
    throw new Error('Method not implemented.');
  }
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateAlimentoRefeicaoDto) {
    return this.prisma.alimentoRefeicao.create({
      data: dto,
    });
  }

  findAll() {
    return this.prisma.alimentoRefeicao.findMany({
      include: {
        alimento: true,
        refeicao: true,
      },
    });
  }

  findOne(alimentoId: number, refeicaoId: number) {
    return this.prisma.alimentoRefeicao.findUnique({
      where: {
        alimentoId_refeicaoId: {
          alimentoId,
          refeicaoId,
        },
      },
      include: {
        alimento: true,
        refeicao: true,
      },
    });
  }

  update(
    alimentoId: number,
    refeicaoId: number,
    dto: UpdateAlimentoRefeicaoDto,
  ) {
    return this.prisma.alimentoRefeicao.update({
      where: {
        alimentoId_refeicaoId: {
          alimentoId,
          refeicaoId,
        },
      },
      data: dto,
    });
  }

  remove(alimentoId: number, refeicaoId: number) {
    return this.prisma.alimentoRefeicao.delete({
      where: {
        alimentoId_refeicaoId: {
          alimentoId,
          refeicaoId,
        },
      },
    });
  }
}
