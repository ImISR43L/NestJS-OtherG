import { IsInt, IsString, IsDateString } from 'class-validator';

export class CreateRefeicaoDto {
  @IsInt()
  usuarioId: number;

  @IsString()
  tipoRefeicao: string;

  @IsDateString()
  hora: string;  // Corrigido para string

  @IsString()
  descricao: string;

  @IsInt()
  fomeNivel: number;

  @IsInt()
  satisfacaoNivel: number;

  alimentos: any;
}
