import { Ruta } from "src/rutas/entities/ruta.entity";
import { Usuario } from "src/usuarios/entities/usuario.entity";
import { Check, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { MAX_ASIENTOS } from "../constants/asientos.consants";

@Entity()
@Check(`"asiento" BETWEEN 1 AND ${MAX_ASIENTOS}`)
export class Ticket {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => Ruta, ruta => ruta.tickets, {
        eager: true,
        nullable: false
    })
    @JoinColumn({
        name: "ruta"
    })
    ruta: Ruta | number;

    @Column({ type: 'date' })
    fecha: string;

    @Column({ type: 'time' })
    hora: string;

    @Column({ type: 'int' })
    asiento: number;

    @ManyToOne(() => Usuario, usuario => usuario.tickets, {
        nullable: false
    })
    @JoinColumn({ name: "usuario" })
    usuario: Usuario | string;

    @Column({ type: 'boolean' })
    comprado: boolean;
}
