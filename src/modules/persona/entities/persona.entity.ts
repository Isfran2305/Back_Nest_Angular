import { User } from "../../users/entities/user.entity";
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Persona{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombres:string

    @Column()
    apellido:string

    @OneToOne (()=>User, (user)=> user.persona, {onDelete:'CASCADE'})
    @JoinColumn()
    user:User;
}