// src/usuario/dto/create-usuario.dto.ts
import { IsString, IsEmail, IsDateString, IsInt } from 'class-validator';

export class CreateUsuarioDto {
  @IsString()
  nome: string;

  @IsEmail()
  email: string;

  @IsString()
  senha: string;

  @IsDateString()
  dataNasc: Date;

  @IsInt()
  peso: number;

  @IsInt()
  altura: number;

  @IsString()
  objetivo: string;

  @IsString()
  telefone: string;
}
