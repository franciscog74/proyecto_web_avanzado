import { IsEmail, IsString, MinLength } from "class-validator";
import { Usuario } from "../entities/usuario.entity";

export class CreateUsuarioDto extends Usuario {
    @IsString()
    @IsEmail()
    email: string;

    @IsString()
    @MinLength(8)
    password: string;
}
