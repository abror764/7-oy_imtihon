import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn } from 'typeorm';
import { Group } from '../groups/group.entity';
import { Payment } from '../payments/payment.entity';
import { Attendance } from '../attendance/attendance.entity';
@Entity('students')
export class Student {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ length: 200 })
  firstName: string;
  @Column({ length: 200, nullable: true })
  lastName: string;
  @Column({ unique: true })
  email: string;
  @Column({ nullable: true })
  phone: string;
  @Column({ nullable: true })
  photoPath: string;
  @ManyToOne(() => Group, (g) => g.students, { nullable: true, eager: true })
  group: Group;
  @OneToMany(() => Payment, (p) => p.student)
  payments: Payment[];
  @OneToMany(() => Attendance, (a) => a.student)
  attendanceRecords: Attendance[];
  @CreateDateColumn()
  createdAt: Date;
}