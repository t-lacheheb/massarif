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

export enum BudgetPeriod {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  YEARLY = 'yearly',
}

export enum BudgetStatus {
  ACTIVE = 'active',
  EXCEEDED = 'exceeded',
  COMPLETED = 'completed',
  INACTIVE = 'inactive',
}

@Entity('budgets')
export class Budget {
  @ApiProperty({ description: 'Unique identifier for the budget' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Budget name', example: 'Monthly Food Budget' })
  @Column({ nullable: false })
  name: string;

  @ApiProperty({ description: 'Budget description', example: 'Budget for food and dining expenses' })
  @Column({ nullable: true, type: 'text' })
  description?: string;

  @ApiProperty({ description: 'Budget amount', example: 500.00 })
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  amount: number;

  @ApiProperty({ description: 'Budget period', enum: BudgetPeriod, default: BudgetPeriod.MONTHLY })
  @Column({
    type: 'enum',
    enum: BudgetPeriod,
    default: BudgetPeriod.MONTHLY,
  })
  period: BudgetPeriod;

  @ApiProperty({ description: 'Budget status', enum: BudgetStatus, default: BudgetStatus.ACTIVE })
  @Column({
    type: 'enum',
    enum: BudgetStatus,
    default: BudgetStatus.ACTIVE,
  })
  status: BudgetStatus;

  @ApiProperty({ description: 'Start date of the budget period', example: '2024-01-01' })
  @Column({ type: 'date', nullable: false })
  startDate: Date;

  @ApiProperty({ description: 'End date of the budget period', example: '2024-01-31' })
  @Column({ type: 'date', nullable: false })
  endDate: Date;

  @ApiProperty({ description: 'Warning threshold percentage', example: 80 })
  @Column({ type: 'int', default: 80 })
  warningThreshold: number;

  @ApiProperty({ description: 'Whether to send notifications when threshold is reached' })
  @Column({ default: true })
  enableNotifications: boolean;

  @ApiProperty({ description: 'Whether the budget is recurring' })
  @Column({ default: false })
  isRecurring: boolean;

  @ApiProperty({ description: 'Recurrence pattern if recurring', example: 'monthly' })
  @Column({ nullable: true })
  recurrencePattern?: string;

  @ApiProperty({ description: 'Color for budget visualization', example: '#4CAF50' })
  @Column({ default: '#4CAF50' })
  color: string;

  @ApiProperty({ description: 'Icon for budget visualization', example: 'wallet' })
  @Column({ nullable: true })
  icon?: string;

  @ApiProperty({ description: 'Whether the budget is active' })
  @Column({ default: true })
  isActive: boolean;

  @ApiProperty({ description: 'Date when the budget was created' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Date when the budget was last updated' })
  @UpdateDateColumn()
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => User, (user) => user.budgets, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @ManyToOne(() => Category, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'categoryId' })
  category: Category;

  @Column({ nullable: true })
  categoryId?: string;

  // Methods
  getFormattedAmount(): string {
    return this.amount.toFixed(2);
  }

  getPeriodLabel(): string {
    const labels = {
      [BudgetPeriod.DAILY]: 'Daily',
      [BudgetPeriod.WEEKLY]: 'Weekly',
      [BudgetPeriod.MONTHLY]: 'Monthly',
      [BudgetPeriod.YEARLY]: 'Yearly',
    };
    return labels[this.period] || 'Unknown';
  }

  getStatusLabel(): string {
    const labels = {
      [BudgetStatus.ACTIVE]: 'Active',
      [BudgetStatus.EXCEEDED]: 'Exceeded',
      [BudgetStatus.COMPLETED]: 'Completed',
      [BudgetStatus.INACTIVE]: 'Inactive',
    };
    return labels[this.status] || 'Unknown';
  }

  isCurrentlyActive(): boolean {
    const now = new Date();
    return this.isActive && now >= this.startDate && now <= this.endDate;
  }

  getDaysRemaining(): number {
    const now = new Date();
    const end = new Date(this.endDate);
    const diffTime = end.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  getProgressPercentage(spentAmount: number): number {
    return Math.min((spentAmount / this.amount) * 100, 100);
  }

  isWarningThresholdReached(spentAmount: number): boolean {
    const percentage = this.getProgressPercentage(spentAmount);
    return percentage >= this.warningThreshold;
  }

  isExceeded(spentAmount: number): boolean {
    return spentAmount > this.amount;
  }
}
