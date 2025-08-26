import { Expense } from '../../expenses/entities/expense.entity';
import { Category } from '../../categories/entities/category.entity';
import { Budget } from '../../budgets/entities/budget.entity';
export declare enum UserRole {
    USER = "user",
    ADMIN = "admin"
}
export declare class User {
    id: string;
    email: string;
    username: string;
    firstName: string;
    lastName: string;
    password: string;
    role: UserRole;
    isActive: boolean;
    profilePicture?: string;
    currency: string;
    timezone: string;
    createdAt: Date;
    updatedAt: Date;
    expenses: Expense[];
    categories: Category[];
    budgets: Budget[];
    hashPassword(): Promise<void>;
    validatePassword(password: string): Promise<boolean>;
    getFullName(): string;
}
