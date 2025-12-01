import { IsString, MaxLength } from "class-validator";
import { Ciudad } from "../entities/ciudad.entity";

export class CreateCiudadDto extends Ciudad {
    @IsString()
    @MaxLength(50)
    nombre: string;

    @IsString()
    @MaxLength(50)
    estado: string;
}
