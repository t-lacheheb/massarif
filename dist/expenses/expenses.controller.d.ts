import { ExpensesService } from './expenses.service';
export declare class ExpensesController {
    private readonly expensesService;
    constructor(expensesService: ExpensesService);
    findByUser(userId: string): Promise<import("./entities/expense.entity").Expense[]>;
}
