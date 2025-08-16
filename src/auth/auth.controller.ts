import {
  Controller,
  Post,
  Body,
  UnauthorizedException,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() dto: LoginDto) {
    const user = await this.authService.validateUser(dto.email, dto.senha);

    if (!user) {
      throw new UnauthorizedException('Email ou senha inválidos');
    }

    return this.authService.login(dto.email, dto.senha);
  }

  @UseGuards(JwtAuthGuard)
  @Post('logout')
  async logout() {
    // O logout com JWT é apenas no lado do cliente (stateless)
    return {
      message: 'Logout efetuado com sucesso. Descarte o token no frontend.',
    };
  }
}
