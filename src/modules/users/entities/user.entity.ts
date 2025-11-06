import { Role } from "../../role/entities/role.entity";
import { Persona } from "../../persona/entities/persona.entity";
import {Column, Entity, JoinColumn, ManyToMany, OneToOne, PrimaryGeneratedColumn} from "typeorm";

@Entity()
export class User{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name:string;

    @Column()
    password:string;

    @OneToOne (()=>Persona, persona=>persona.user,{cascade:true})
    @JoinColumn()
    persona:Persona;

    @ManyToMany(()=>Role)
    Roles:Role
}