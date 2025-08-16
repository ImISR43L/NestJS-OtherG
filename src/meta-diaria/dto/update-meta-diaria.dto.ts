import { IsOptional, IsInt, Min, Max } from 'class-validator';

export class UpdateMetaDiariaDto {
  @IsOptional()
  @IsInt()
  @Min(0)
  calDiarias?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  aguaMl?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  atingidoPorcentagem?: number;
}
