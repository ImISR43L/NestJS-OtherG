import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Patch,
  Delete,
} from '@nestjs/common';
import { AlimentoService } from './alimento.service';
import { CreateAlimentoDto } from './dto/create-alimento.dto';
import { UpdateAlimentoDto } from './dto/update-alimento.dto';

@Controller('alimento')
export class AlimentoController {
  constructor(private readonly alimentoService: AlimentoService) {}

  @Post()
  create(@Body() dto: CreateAlimentoDto) {
    return this.alimentoService.create(dto);
  }

  @Get()
  findAll() {
    return this.alimentoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.alimentoService.findOne(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateAlimentoDto) {
    return this.alimentoService.update(+id, dto);
  }

  @Patch(':id')
  patch(@Param('id') id: string, @Body() dto: Partial<UpdateAlimentoDto>) {
    return this.alimentoService.patch(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.alimentoService.remove(+id);
  }
}
