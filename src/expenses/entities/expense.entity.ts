import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../../users/entities/user.entity';
import { Category } from '../../categories/entities/category.entity';

export enum ExpenseType {
  INCOME = 'income',
  EXPENSE = 'expense',
}

export enum PaymentMethod {
  CASH = 'cash',
  CREDIT_CARD = 'credit_card',
  DEBIT_CARD = 'debit_card',
  BANK_TRANSFER = 'bank_transfer',
  DIGITAL_WALLET = 'digital_wallet',
  OTHER = 'other',
}

@Entity('expenses')
export class Expense {
  @ApiProperty({ description: 'Unique identifier for the expense' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Expense title/description', example: 'Lunch at restaurant' })
  @Column({ nullable: false })
  title: string;

  @ApiProperty({ description: 'Detailed description of the expense', example: 'Business lunch with client' })
  @Column({ nullable: true, type: 'text' })
  description?: string;

  @ApiProperty({ description: 'Amount of the expense', example: 25.50 })
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  amount: number;

  @ApiProperty({ description: 'Type of transaction', enum: ExpenseType, default: ExpenseType.EXPENSE })
  @Column({
    type: 'enum',
    enum: ExpenseType,
    default: ExpenseType.EXPENSE,
  })
  type: ExpenseType;

  @ApiProperty({ description: 'Payment method used', enum: PaymentMethod, default: PaymentMethod.CASH })
  @Column({
    type: 'enum',
    enum: PaymentMethod,
    default: PaymentMethod.CASH,
  })
  paymentMethod: PaymentMethod;

  @ApiProperty({ description: 'Date when the expense occurred', example: '2024-01-15' })
  @Column({ type: 'date', nullable: false })
  expenseDate: Date;

  @ApiProperty({ description: 'Time when the expense occurred', example: '14:30:00' })
  @Column({ type: 'time', nullable: true })
  expenseTime?: string;

  @ApiProperty({ description: 'Location where the expense occurred', example: 'Downtown Mall' })
  @Column({ nullable: true })
  location?: string;

  @ApiProperty({ description: 'Receipt image URL' })
  @Column({ nullable: true })
  receiptUrl?: string;

  @ApiProperty({ description: 'Whether this is a recurring expense' })
  @Column({ default: false })
  isRecurring: boolean;

  @ApiProperty({ description: 'Recurrence pattern if recurring', example: 'weekly' })
  @Column({ nullable: true })
  recurrencePattern?: string;

  @ApiProperty({ description: 'Tags for categorization', example: ['business', 'food'] })
  @Column({ type: 'text', array: true, default: [] })
  tags: string[];

  @ApiProperty({ description: 'Whether the expense is shared with others' })
  @Column({ default: false })
  isShared: boolean;

  @ApiProperty({ description: 'Notes or additional information' })
  @Column({ type: 'text', nullable: true })
  notes?: string;

  @ApiProperty({ description: 'Date when the expense was created' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Date when the expense was last updated' })
  @UpdateDateColumn()
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => User, (user) => user.expenses, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @ManyToOne(() => Category, (category) => category.expenses, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'categoryId' })
  category: Category;

  @Column({ nullable: true })
  categoryId?: string;

  // Methods
  getFormattedAmount(): string {
    return this.amount.toFixed(2);
  }

  getExpenseTypeLabel(): string {
    return this.type === ExpenseType.INCOME ? 'Income' : 'Expense';
  }

  getPaymentMethodLabel(): string {
    const labels = {
      [PaymentMethod.CASH]: 'Cash',
      [PaymentMethod.CREDIT_CARD]: 'Credit Card',
      [PaymentMethod.DEBIT_CARD]: 'Debit Card',
      [PaymentMethod.BANK_TRANSFER]: 'Bank Transfer',
      [PaymentMethod.DIGITAL_WALLET]: 'Digital Wallet',
      [PaymentMethod.OTHER]: 'Other',
    };
    return labels[this.paymentMethod] || 'Unknown';
  }

  isExpense(): boolean {
    return this.type === ExpenseType.EXPENSE;
  }

  isIncome(): boolean {
    return this.type === ExpenseType.INCOME;
  }
}
