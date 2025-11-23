import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn } from 'typeorm';
import { Teacher } from '../teachers/teacher.entity';
import { Student } from '../students/student.entity';
import { Payment } from '../payments/payment.entity';
@Entity('groups')
export class Group {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ length: 200 })
  title: string;
  @Column({ type: 'numeric', default: 0 })
  fee: number;
  @ManyToOne(() => Teacher, (t) => t.groups, { nullable: true, eager: true })
  teacher: Teacher;
  @OneToMany(() => Student, (s) => s.group)
  students: Student[];
  @OneToMany(() => Payment, (p) => p.group)
  payments: Payment[];
  @CreateDateColumn()
  createdAt: Date;
}