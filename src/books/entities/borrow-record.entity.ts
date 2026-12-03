import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { BorrowRecord } from '@DenHelloWorld/service-protos/dist/proto/library/borrow_record';

@Entity('borrow_records')
export class BorrowRecordEntity
  implements Omit<BorrowRecord, 'id' | 'borrowedAt' | 'returnedAt'>
{
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  bookId: string;

  @Column()
  customerId: string;

  @CreateDateColumn()
  borrowedAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  returnedAt: Date | null;
}