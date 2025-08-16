import { Module } from '@nestjs/common';
import { MetaDiariaService } from './meta-diaria.service';
import { MetaDiariaController } from './meta-diaria.controller';

@Module({
  controllers: [MetaDiariaController],
  providers: [MetaDiariaService],
})
export class MetaDiariaModule {}
