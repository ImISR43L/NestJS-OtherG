import { Module } from '@nestjs/common';
import { AlimentoRefeicaoService } from './alimento-refeicao.service';
import { AlimentoRefeicaoController } from './alimento-refeicao.controller';

@Module({
  controllers: [AlimentoRefeicaoController],
  providers: [AlimentoRefeicaoService],
})
export class AlimentoRefeicaoModule {}
