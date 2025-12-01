import { Ticket } from "src/tickets/entities/ticket.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Usuario {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({
        type: 'text',
        unique: true
    })
    email: string;

    @Column({ type: 'text' })
    password: string;

    @OneToMany(() => Ticket, ticket => ticket.usuario)
    tickets: Ticket[]
}
