import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { Repository } from 'typeorm';
import { compare, hash } from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import type { Response } from 'express';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepository: Repository<Usuario>,
    private jwtService: JwtService
  ) { }

  async signup(createUsuarioDto: CreateUsuarioDto) {
    const { email, password } = createUsuarioDto;
    const usuarioRepetido = await this.usuarioRepository.findOneBy({ email });
    if (usuarioRepetido)
      throw new BadRequestException("Usuario repetido");

    createUsuarioDto.password = await hash(password, 5);
    return await this.usuarioRepository.save(createUsuarioDto);
  }

  async login(createUsuarioDto: CreateUsuarioDto, response: Response) {
    const { email, password } = createUsuarioDto;
    const usuario = await this.usuarioRepository.findOneBy({ email });

    const match = await compare(password, this.notFound(usuario).password);

    if (!match)
      throw new UnauthorizedException("Contraseña incorrecta");

    const token = this.jwtService.sign({
      email,
      user: usuario?.id
    });
    return this.tokenCookies(token, response);
  }

  async update(id: string, updateUsuarioDto: UpdateUsuarioDto) {
    const { password } = updateUsuarioDto;
    if (password)
      updateUsuarioDto.password = await hash(password, 5);

    const usuario = await this.usuarioRepository.preload({
      id,
      ...updateUsuarioDto
    });
    return this.usuarioRepository.save(this.notFound(usuario));
  }

  async remove(id: string) {
    const del = await this.usuarioRepository.delete({ id });
    if (!del.affected)
      this.notFound(null);
    return {
      message: `Usuario con ID ${id} eliminado correctamente`
    };
  }

  notFound(usuario: Usuario | null | undefined) {
    if (!usuario)
      throw new NotFoundException("Usuario no encontrado");
    return usuario;
  }

  tokenCookies(token: string, response: Response) {
    const tokenName = process.env.TOKEN_NAME ?? 'auth_autobus_token';
    response.cookie(tokenName, token, {
      httpOnly: false,
      secure: true,
      sameSite: 'none',
      maxAge: 1000 * 60 * 60 * 24 * 7
    });
    return token;
  }
}
