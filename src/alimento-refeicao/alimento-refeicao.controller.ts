import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Patch,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { AlimentoRefeicaoService } from './alimento-refeicao.service';
import { CreateAlimentoRefeicaoDto } from './dto/create-alimento-refeicao.dto';
import { UpdateAlimentoRefeicaoDto } from './dto/update-alimento-refeicao.dto';

@Controller('alimento-refeicao')
export class AlimentoRefeicaoController {
  constructor(private readonly service: AlimentoRefeicaoService) {}

  @Post()
  create(@Body() dto: CreateAlimentoRefeicaoDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':alimentoId/:refeicaoId')
  findOne(
    @Param('alimentoId', ParseIntPipe) alimentoId: number,
    @Param('refeicaoId', ParseIntPipe) refeicaoId: number,
  ) {
    return this.service.findOne(alimentoId, refeicaoId);
  }

  @Put(':alimentoId/:refeicaoId')
  update(
    @Param('alimentoId', ParseIntPipe) alimentoId: number,
    @Param('refeicaoId', ParseIntPipe) refeicaoId: number,
    @Body() dto: UpdateAlimentoRefeicaoDto,
  ) {
    return this.service.update(alimentoId, refeicaoId, dto);
  }

  @Patch(':alimentoId/:refeicaoId')
  patch(
    @Param('alimentoId', ParseIntPipe) alimentoId: number,
    @Param('refeicaoId', ParseIntPipe) refeicaoId: number,
    @Body() dto: Partial<UpdateAlimentoRefeicaoDto>,
  ) {
    return this.service.patch(alimentoId, refeicaoId, dto);
  }

  @Delete(':alimentoId/:refeicaoId')
  remove(
    @Param('alimentoId', ParseIntPipe) alimentoId: number,
    @Param('refeicaoId', ParseIntPipe) refeicaoId: number,
  ) {
    return this.service.remove(alimentoId, refeicaoId);
  }
}
