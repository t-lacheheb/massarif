import { BudgetsService } from './budgets.service';
export declare class BudgetsController {
    private readonly budgetsService;
    constructor(budgetsService: BudgetsService);
    findByUser(userId: string): Promise<import("./entities/budget.entity").Budget[]>;
}
