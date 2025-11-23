import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Student } from '../students/student.entity';
import { Group } from '../groups/group.entity';
@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ type: 'numeric' })
  amount: number;
  @Column({ type: 'date' })
  date: string;
  @ManyToOne(() => Student, (s) => s.payments, { eager: true })
  student: Student;
  @ManyToOne(() => Group, (g) => g.payments, { eager: true })
  group: Group;
  @CreateDateColumn()
  createdAt: Date;
}