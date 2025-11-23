import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Student } from '../students/student.entity';
import { Group } from '../groups/group.entity';
@Entity('attendance')
export class Attendance {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ type: 'date' })
  date: string;
  @ManyToOne(() => Group, (g) => g.id, { eager: true })
  group: Group;
  @ManyToOne(() => Student, (s) => s.attendanceRecords, { eager: true })
  student: Student;
  @Column({ default: true })
  present: boolean;
  @CreateDateColumn()
  createdAt: Date;
}