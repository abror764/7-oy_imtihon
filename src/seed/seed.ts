import { DataSource } from 'typeorm';
import { Student } from '../students/student.entity';
import { Teacher } from '../teachers/teacher.entity';
import { Group } from '../groups/group.entity';
import { Payment } from '../payments/payment.entity';
import { Inquiry } from '../inquiries/inquiry.entity';
import { Attendance } from '../attendance/attendance.entity';
import { User } from '../auth/user.entity';
import * as bcrypt from 'bcrypt';
import 'dotenv/config';
async function run() {
  const ds = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASS || 'postgres',
    database: process.env.DB_NAME || 'crm',
    entities: [Student, Teacher, Group, Payment, Inquiry, Attendance, User],
    synchronize: true
  });
  await ds.initialize();
  const userRepo = ds.getRepository(User);
  const teacherRepo = ds.getRepository(Teacher);
  const groupRepo = ds.getRepository(Group);
  const studentRepo = ds.getRepository(Student);
  const paymentRepo = ds.getRepository(Payment);
  const inquiryRepo = ds.getRepository(Inquiry);
  const attendanceRepo = ds.getRepository(Attendance);
  await attendanceRepo.delete({});
  await paymentRepo.delete({});
  await studentRepo.delete({});
  await groupRepo.delete({});
  await teacherRepo.delete({});
  await inquiryRepo.delete({});
  await userRepo.delete({});
  const adminPass = await bcrypt.hash('adminpass', 10);
  const staffPass = await bcrypt.hash('staffpass', 10);
  await userRepo.save([{ username: 'admin', password: adminPass, role: 'admin' }, { username: 'staff', password: staffPass, role: 'staff' }]);
  const t1 = await teacherRepo.save({ name: 'John Doe', email: 'john@example.com' } as any);
  const t2 = await teacherRepo.save({ name: 'Jane Smith', email: 'jane@example.com' } as any);
  const g1 = await groupRepo.save({ title: 'Group A', fee: 100, teacher: t1 } as any);
  const g2 = await groupRepo.save({ title: 'Group B', fee: 150, teacher: t2 } as any);
  const s1 = await studentRepo.save({ firstName: 'Ali', lastName: 'Khan', email: 'ali@example.com', group: g1 } as any);
  const s2 = await studentRepo.save({ firstName: 'Sara', lastName: 'Lee', email: 'sara@example.com', group: g1 } as any);
  const s3 = await studentRepo.save({ firstName: 'Tom', lastName: 'H', email: 'tom@example.com', group: g2 } as any);
  await paymentRepo.save([{ amount: 100, date: new Date().toISOString().slice(0, 10), student: s1, group: g1 } as any, { amount: 50, date: new Date().toISOString().slice(0, 10), student: s2, group: g1 } as any]);
  await inquiryRepo.save([{ name: 'Customer A', message: 'Interested in Group A', email: 'c1@example.com' } as any, { name: 'Customer B', message: 'More info', email: 'c2@example.com' } as any]);
  await attendanceRepo.save([{ date: new Date().toISOString().slice(0, 10), group: g1, student: s1, present: true } as any, { date: new Date().toISOString().slice(0, 10), group: g1, student: s2, present: false } as any]);
  await ds.destroy();
  process.exit(0);
}
run();