import { User } from '../../users/entities/user.entity';
import { Category } from '../../categories/entities/category.entity';
export declare enum ExpenseType {
    INCOME = "income",
    EXPENSE = "expense"
}
export declare enum PaymentMethod {
    CASH = "cash",
    CREDIT_CARD = "credit_card",
    DEBIT_CARD = "debit_card",
    BANK_TRANSFER = "bank_transfer",
    DIGITAL_WALLET = "digital_wallet",
    OTHER = "other"
}
export declare class Expense {
    id: string;
    title: string;
    description?: string;
    amount: number;
    type: ExpenseType;
    paymentMethod: PaymentMethod;
    expenseDate: Date;
    expenseTime?: string;
    location?: string;
    receiptUrl?: string;
    isRecurring: boolean;
    recurrencePattern?: string;
    tags: string[];
    isShared: boolean;
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
    user: User;
    userId: string;
    category: Category;
    categoryId?: string;
    getFormattedAmount(): string;
    getExpenseTypeLabel(): string;
    getPaymentMethodLabel(): string;
    isExpense(): boolean;
    isIncome(): boolean;
}
