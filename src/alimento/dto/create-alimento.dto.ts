import { IsInt, IsString } from 'class-validator';

export class CreateAlimentoDto {
  @IsString()
  nome: string;

  @IsInt()
  calorias: number;

  @IsString()
  categoria: string;
}
