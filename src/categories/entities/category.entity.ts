import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../../users/entities/user.entity';
import { Expense } from '../../expenses/entities/expense.entity';

export enum CategoryType {
  INCOME = 'income',
  EXPENSE = 'expense',
}

@Entity('categories')
export class Category {
  @ApiProperty({ description: 'Unique identifier for the category' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Category name', example: 'Food & Dining' })
  @Column({ nullable: false })
  name: string;

  @ApiProperty({ description: 'Category description', example: 'All food related expenses' })
  @Column({ nullable: true })
  description?: string;

  @ApiProperty({ description: 'Category type', enum: CategoryType, default: CategoryType.EXPENSE })
  @Column({
    type: 'enum',
    enum: CategoryType,
    default: CategoryType.EXPENSE,
  })
  type: CategoryType;

  @ApiProperty({ description: 'Category color in hex format', example: '#FF6B6B' })
  @Column({ default: '#FF6B6B' })
  color: string;

  @ApiProperty({ description: 'Category icon name', example: 'utensils' })
  @Column({ nullable: true })
  icon?: string;

  @ApiProperty({ description: 'Whether this is a default system category' })
  @Column({ default: false })
  isDefault: boolean;

  @ApiProperty({ description: 'Whether the category is active' })
  @Column({ default: true })
  isActive: boolean;

  @ApiProperty({ description: 'Sort order for display purposes' })
  @Column({ default: 0 })
  sortOrder: number;

  @ApiProperty({ description: 'Date when the category was created' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Date when the category was last updated' })
  @UpdateDateColumn()
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => User, (user) => user.categories, { onDelete: 'CASCADE' })
  user: User;

  @Column()
  userId: string;

  @OneToMany(() => Expense, (expense) => expense.category)
  expenses: Expense[];

  // Method to get display name
  getDisplayName(): string {
    return this.name;
  }

  // Method to get category type label
  getTypeLabel(): string {
    return this.type === CategoryType.INCOME ? 'Income' : 'Expense';
  }
}
