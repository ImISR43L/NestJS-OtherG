import { IsInt, IsPositive, IsString, IsIn, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateExercicioDto {
  @IsInt({ message: 'O ID do usuário deve ser um número inteiro.' })
  @IsPositive({ message: 'O ID do usuário deve ser positivo.' })
  @Type(() => Number)
  usuarioId: number;

  @IsString({ message: 'O tipo do exercício deve ser uma string.' })
  tipo: string;

  @IsInt({ message: 'A duração deve ser um número inteiro (minutos).' })
  @Min(1, { message: 'A duração deve ser no mínimo 1 minuto.' })
  @Type(() => Number)
  duracaoMin: number;

  @IsInt({ message: 'As calorias gastas devem ser um número inteiro.' })
  @Min(1, { message: 'As calorias gastas devem ser no mínimo 1.' })
  @Type(() => Number)
  caloriasGastas: number;

  @IsString({ message: 'A intensidade deve ser uma string.' })
  @IsIn(['Baixa', 'Moderada', 'Alta'], {
    message: 'A intensidade deve ser: Baixa, Moderada ou Alta.',
  })
  intensidade: string;

  @IsString({ message: 'O equipamento deve ser uma string.' })
  equipamento: string;
}
