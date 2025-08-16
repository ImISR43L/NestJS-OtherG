import {
  IsOptional,
  IsString,
  IsInt,
  IsDateString,
  Min,
  MaxLength,
} from 'class-validator';

export class UpdateExercicioDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  tipo?: string;

  @IsOptional()
  @IsDateString()
  hora?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  duracaoMin?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  caloriasGastas?: number;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  intensidade?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  equipamento?: string;
}
