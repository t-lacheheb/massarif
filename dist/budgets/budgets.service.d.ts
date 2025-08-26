import { Repository } from 'typeorm';
import { Budget } from './entities/budget.entity';
export declare class BudgetsService {
    private readonly budgetsRepository;
    constructor(budgetsRepository: Repository<Budget>);
    findByUserId(userId: string): Promise<Budget[]>;
}
