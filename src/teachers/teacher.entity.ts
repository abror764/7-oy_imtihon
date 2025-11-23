import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn } from 'typeorm';
import { Group } from '../groups/group.entity';
@Entity('teachers')
export class Teacher {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ length: 200 })
  name: string;
  @Column({ nullable: true })
  email: string;
  @Column({ nullable: true })
  phone: string;
  @Column({ nullable: true })
  photoPath: string;
  @OneToMany(() => Group, (g) => g.teacher)
  groups: Group[];
  @CreateDateColumn()
  createdAt: Date;
}