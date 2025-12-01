import { BadRequestException, Inject, Injectable, NotFoundException, Scope } from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Ticket } from './entities/ticket.entity';
import { Repository } from 'typeorm';
import { REQUEST } from '@nestjs/core';

@Injectable({ scope: Scope.REQUEST })
export class TicketsService {
  constructor(
    @InjectRepository(Ticket)
    private ticketRepository: Repository<Ticket>,
    @Inject(REQUEST)
    private request: any
  ) { }
  async create(createTicketDto: CreateTicketDto) {
    if (createTicketDto.fecha < new Date().toISOString().slice(0, 10))
      throw new BadRequestException("Fecha anterior al día de hoy");

    if (!createTicketDto.usuario)
      createTicketDto.usuario = this.request.user;

    const ticketRepetido = await this.ticketRepository.findOneBy({
      ruta: createTicketDto.ruta,
      fecha: createTicketDto.fecha,
      hora: createTicketDto.hora,
      asiento: createTicketDto.asiento
    });
    if (ticketRepetido)
      throw new BadRequestException("Asiento no disponible");
    createTicketDto.comprado = false;
    return await this.ticketRepository.save(createTicketDto);
  }

  async findOne(id: string) {
    const ticket = await this.ticketRepository.findOne({
      where: { id },
      relations: { usuario: true }
    });
    return this.notFound(id, ticket);
  }

  async carrito() {
    const id = this.request.user;
    const carrito = await this.ticketRepository.findBy({
      usuario: { id },
      comprado: false
    });
    if (!carrito.length)
      throw new NotFoundException(carrito);
    return carrito;
  }

  async comprar() {
    const carrito = (await this.carrito())
      .map(ticket => {
        ticket.comprado = true;
        return ticket;
      });
    return await this.ticketRepository.save(carrito);
  }

  async update(id: string, updateTicketDto: UpdateTicketDto) {
    const ticket = await this.ticketRepository.preload({
      id,
      ...updateTicketDto
    });
    return this.ticketRepository.save(this.notFound(id, ticket));
  }

  async remove(id: string) {
    const del = await this.ticketRepository.delete({
      id
    });
    if (!del.affected)
      this.notFound(id, null);

    return {
      message: `Elemento con ID ${id} eliminado correctamente`
    };
  }

  async vaciarCarrito() {
    const id = this.request.user;
    const del = await this.ticketRepository.delete({
      usuario: { id },
      comprado: false
    });
    if (!del.affected) {
      throw new NotFoundException({
        message: `Carrito vacío`,
        affected: 0
      });
    }

    return {
      message: `Carrito vaciado, con ${del.affected} elementos`,
      affected: del.affected
    };
  }

  notFound(id: string, ticket: Ticket | null | undefined) {
    if (!ticket)
      throw new NotFoundException(`Elemento con ID ${id} no encontrado`);
    return ticket;
  }
}
