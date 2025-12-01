import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { RutasService } from './rutas.service';
import { CreateRutaDto } from './dto/create-ruta.dto';
import { UpdateRutaDto } from './dto/update-ruta.dto';
import { DisabledGuard } from 'src/usuarios/guards/disabled.guard';

@Controller('rutas')
export class RutasController {
  constructor(private readonly rutasService: RutasService) {}

  /**
   * **Ruta desactivada**
   */
  @UseGuards(DisabledGuard)
  @Post()
  create(@Body() createRutaDto: CreateRutaDto) {
    return this.rutasService.create(createRutaDto);
  }

  @Get()
  findAll() {
    return this.rutasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rutasService.findOne(+id);
  }

  /**
   * **Ruta desactivada**
   */
  @UseGuards(DisabledGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRutaDto: UpdateRutaDto) {
    return this.rutasService.update(+id, updateRutaDto);
  }

  /**
   * **Ruta desactivada**
   */
  @UseGuards(DisabledGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rutasService.remove(+id);
  }
}
