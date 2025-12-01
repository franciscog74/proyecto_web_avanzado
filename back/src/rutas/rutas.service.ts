import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRutaDto } from './dto/create-ruta.dto';
import { UpdateRutaDto } from './dto/update-ruta.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Ruta } from './entities/ruta.entity';
import { Repository } from 'typeorm';

@Injectable()
export class RutasService {
  constructor(
    @InjectRepository(Ruta)
    private rutaRepository: Repository<Ruta>
  ) { }

  async create(createRutaDto: CreateRutaDto) {
    const rutaInversa = {
      desde: createRutaDto.hacia,
      hacia: createRutaDto.desde,
      horario: createRutaDto.horario
    } as CreateRutaDto;
    await this.rutaRepository.save(rutaInversa);
    return await this.rutaRepository.save(createRutaDto);
  }

  async findAll() {
    return await this.rutaRepository.find();
  }

  async findOne(id: number) {
    const ruta = await this.rutaRepository.findOneBy({ id });
    return this.notFound(id, ruta);
  }

  async update(id: number, updateRutaDto: UpdateRutaDto) {
    const ruta = await this.rutaRepository.preload({
      id,
      ...updateRutaDto
    });
    return await this.rutaRepository.save(this.notFound(id, ruta));
  }

  async remove(id: number) {
    const del = await this.rutaRepository.delete({ id });
    if (!del.affected)
      this.notFound(id, null);
    
    return {
      message: `Elemento con ID ${id} eliminado correctamente`
    };
  }

  notFound(id: number, ruta: Ruta | undefined | null) {
    if (!ruta)
      throw new NotFoundException(`Elemento con ID ${id} no encontrado`);
    return ruta;
  }
}
