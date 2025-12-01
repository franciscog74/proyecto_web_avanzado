import { Controller, Post, Body, Patch, Param, Delete, ParseUUIDPipe, Res } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import type { Response } from 'express';
import { Public } from './decorators/public.decorator';

@Controller()
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) { }

  @Public()
  @Post('signup')
  signup(@Body() createUsuarioDto: CreateUsuarioDto) {
    return this.usuariosService.signup(createUsuarioDto);
  }

  @Public()
  @Post('login')
  login(
    @Body() createUsuarioDto: CreateUsuarioDto,
    @Res({ passthrough: true }) response: Response
  ) {
    return this.usuariosService.login(createUsuarioDto, response);
  }

  @Patch('usuarios/:id')
  update(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
    @Body() updateUsuarioDto: UpdateUsuarioDto
  ) {
    return this.usuariosService.update(id, updateUsuarioDto);
  }

  @Delete('usuarios/:id')
  remove(@Param('id', new ParseUUIDPipe({ version: '4' })) id: string) {
    return this.usuariosService.remove(id);
  }
}
