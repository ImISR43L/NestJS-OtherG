import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuarioModule } from './usuario/usuario.module';
import { AlimentoModule } from './alimento/alimento.module';
import { RefeicaoModule } from './refeicao/refeicao.module';
import { MetaDiariaModule } from './meta-diaria/meta-diaria.module';
import { AlimentoRefeicaoModule } from './alimento-refeicao/alimento-refeicao.module';
import { ExercicioModule } from './exercicio/exercicio.module';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './prisma/prisma.service';
import { PrismaModule } from './prisma/prisma.module';
@Module({
  imports: [
    PrismaModule,
    UsuarioModule,
    AlimentoModule,
    RefeicaoModule,
    MetaDiariaModule,
    AlimentoRefeicaoModule,
    ExercicioModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
