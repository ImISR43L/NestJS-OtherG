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
import { RefeicaoService } from './refeicao.service';
import { CreateRefeicaoDto } from './dto/CreateRefeicaoDto';
import { UpdateRefeicaoDto } from './dto/UpdateRefeicao.Dto';

@Controller('refeicoes')
export class RefeicaoController {
  constructor(private readonly refeicaoService: RefeicaoService) {}

  @Post()
  create(@Body() dto: CreateRefeicaoDto) {
    return this.refeicaoService.create(dto);
  }

  @Get()
  findAll() {
    return this.refeicaoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.refeicaoService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateRefeicaoDto,
  ) {
    return this.refeicaoService.update(id, dto);
  }

  @Patch(':id')
  patch(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: Partial<UpdateRefeicaoDto>,
  ) {
    return this.refeicaoService.patch(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.refeicaoService.remove(id);
  }
}
