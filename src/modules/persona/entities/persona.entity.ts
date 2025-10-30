import { User } from "../../users/entities/user.entity";
import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Persona{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombres:string

    @Column()
    apellido:string

    @OneToOne (()=>User)
    user:User
}