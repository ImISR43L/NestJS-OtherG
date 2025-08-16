import {
  IsOptional,
  IsString,
  IsInt,
  Min,
  Max,
  IsDateString,
  MaxLength,
} from 'class-validator';

export class UpdateRefeicaoDto {
  @IsOptional()
  @IsString()
  @MaxLength(50)
  tipoRefeicao?: string;

  @IsOptional()
  @IsDateString()
  hora?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  descricao?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  fomeNivel?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  satisfacaoNivel?: number;

  @IsOptional()
  @IsInt()
  usuarioId?: number;
}
