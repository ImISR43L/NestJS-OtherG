import { IsDateString, IsInt } from 'class-validator';

export class CreateMetaDiariaDto {
  @IsInt()
  usuarioId: number;

  @IsDateString()
  dataMeta: Date;

  @IsInt()
  calDiarias: number;

  @IsInt()
  aguaMl: number;

  @IsInt()
  atingidoPorcentagem: number; // de 0 a 100
}
