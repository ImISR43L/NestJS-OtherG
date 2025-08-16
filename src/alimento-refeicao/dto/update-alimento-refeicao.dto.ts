import { IsInt, IsOptional, Min } from 'class-validator';

export class UpdateAlimentoRefeicaoDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  quantidade?: number;
}
