import { IsMilitaryTime, IsString, IsUUID } from "class-validator";
import { Ruta } from "../entities/ruta.entity";

export class CreateRutaDto extends Ruta {
    @IsUUID('4')
    desde: string;

    @IsUUID('4')
    hacia: string;

    @IsString({ each: true })
    @IsMilitaryTime({ each: true })
    horario: string[];
}
