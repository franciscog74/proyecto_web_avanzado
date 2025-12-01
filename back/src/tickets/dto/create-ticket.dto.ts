import { MAX_ASIENTOS } from "../constants/asientos.consants";
import { Ticket } from "../entities/ticket.entity";
import { IsDateString, IsMilitaryTime, IsNumber, IsOptional, IsString, IsUUID, Max, Min } from "class-validator";

export class CreateTicketDto extends Ticket {
    @IsNumber()
    @Min(0)
    ruta: number;

    @IsDateString()
    fecha: string;

    @IsString()
    @IsMilitaryTime()
    hora: string;

    @IsNumber()
    @Min(1)
    @Max(MAX_ASIENTOS)
    asiento: number;

    @IsOptional()
    @IsUUID('4')
    usuario: string;
}
