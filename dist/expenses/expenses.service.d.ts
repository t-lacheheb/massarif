import { Repository } from 'typeorm';
import { Expense } from './entities/expense.entity';
export declare class ExpensesService {
    private readonly expensesRepository;
    constructor(expensesRepository: Repository<Expense>);
    findByUserId(userId: string): Promise<Expense[]>;
}
