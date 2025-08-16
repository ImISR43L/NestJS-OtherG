import { IsInt, IsPositive, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateAlimentoRefeicaoDto {
  @IsInt({ message: 'O ID do alimento deve ser um número inteiro.' })
  @IsPositive({ message: 'O ID do alimento deve ser positivo.' })
  @Type(() => Number)
  alimentoId: number;

  @IsInt({ message: 'O ID da refeição deve ser um número inteiro.' })
  @IsPositive({ message: 'O ID da refeição deve ser positivo.' })
  @Type(() => Number)
  refeicaoId: number;

  @IsInt({ message: 'A quantidade deve ser um número inteiro.' })
  @Min(1, { message: 'A quantidade deve ser no mínimo 1.' })
  @Type(() => Number)
  quantidade: number;
}
