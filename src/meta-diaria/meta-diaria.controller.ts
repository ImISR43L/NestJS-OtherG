import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import { MetaDiariaService } from './meta-diaria.service';
import { CreateMetaDiariaDto } from './dto/create-meta-diaria.dto';
import { UpdateMetaDiariaDto } from './dto/update-meta-diaria.dto';

@Controller('meta-diaria')
export class MetaDiariaController {
  constructor(private readonly metaDiariaService: MetaDiariaService) {}

  @Post()
  create(@Body() dto: CreateMetaDiariaDto) {
    return this.metaDiariaService.create(dto);
  }

  @Get()
  findAll() {
    return this.metaDiariaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.metaDiariaService.findOne(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateMetaDiariaDto) {
    return this.metaDiariaService.update(+id, dto);
  }

  @Patch(':id')
  partialUpdate(
    @Param('id') id: string,
    @Body() dto: Partial<UpdateMetaDiariaDto>,
  ) {
    return this.metaDiariaService.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.metaDiariaService.remove(+id);
  }
}
