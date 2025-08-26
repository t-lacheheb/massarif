import { User } from '../../users/entities/user.entity';
import { Expense } from '../../expenses/entities/expense.entity';
export declare enum CategoryType {
    INCOME = "income",
    EXPENSE = "expense"
}
export declare class Category {
    id: string;
    name: string;
    description?: string;
    type: CategoryType;
    color: string;
    icon?: string;
    isDefault: boolean;
    isActive: boolean;
    sortOrder: number;
    createdAt: Date;
    updatedAt: Date;
    user: User;
    userId: string;
    expenses: Expense[];
    getDisplayName(): string;
    getTypeLabel(): string;
}
