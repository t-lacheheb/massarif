import { User } from '../../users/entities/user.entity';
import { Category } from '../../categories/entities/category.entity';
export declare enum BudgetPeriod {
    DAILY = "daily",
    WEEKLY = "weekly",
    MONTHLY = "monthly",
    YEARLY = "yearly"
}
export declare enum BudgetStatus {
    ACTIVE = "active",
    EXCEEDED = "exceeded",
    COMPLETED = "completed",
    INACTIVE = "inactive"
}
export declare class Budget {
    id: string;
    name: string;
    description?: string;
    amount: number;
    period: BudgetPeriod;
    status: BudgetStatus;
    startDate: Date;
    endDate: Date;
    warningThreshold: number;
    enableNotifications: boolean;
    isRecurring: boolean;
    recurrencePattern?: string;
    color: string;
    icon?: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    user: User;
    userId: string;
    category: Category;
    categoryId?: string;
    getFormattedAmount(): string;
    getPeriodLabel(): string;
    getStatusLabel(): string;
    isCurrentlyActive(): boolean;
    getDaysRemaining(): number;
    getProgressPercentage(spentAmount: number): number;
    isWarningThresholdReached(spentAmount: number): boolean;
    isExceeded(spentAmount: number): boolean;
}
