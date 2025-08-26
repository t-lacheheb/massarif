"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Budget = exports.BudgetStatus = exports.BudgetPeriod = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const user_entity_1 = require("../../users/entities/user.entity");
const category_entity_1 = require("../../categories/entities/category.entity");
var BudgetPeriod;
(function (BudgetPeriod) {
    BudgetPeriod["DAILY"] = "daily";
    BudgetPeriod["WEEKLY"] = "weekly";
    BudgetPeriod["MONTHLY"] = "monthly";
    BudgetPeriod["YEARLY"] = "yearly";
})(BudgetPeriod || (exports.BudgetPeriod = BudgetPeriod = {}));
var BudgetStatus;
(function (BudgetStatus) {
    BudgetStatus["ACTIVE"] = "active";
    BudgetStatus["EXCEEDED"] = "exceeded";
    BudgetStatus["COMPLETED"] = "completed";
    BudgetStatus["INACTIVE"] = "inactive";
})(BudgetStatus || (exports.BudgetStatus = BudgetStatus = {}));
let Budget = class Budget {
    getFormattedAmount() {
        return this.amount.toFixed(2);
    }
    getPeriodLabel() {
        const labels = {
            [BudgetPeriod.DAILY]: 'Daily',
            [BudgetPeriod.WEEKLY]: 'Weekly',
            [BudgetPeriod.MONTHLY]: 'Monthly',
            [BudgetPeriod.YEARLY]: 'Yearly',
        };
        return labels[this.period] || 'Unknown';
    }
    getStatusLabel() {
        const labels = {
            [BudgetStatus.ACTIVE]: 'Active',
            [BudgetStatus.EXCEEDED]: 'Exceeded',
            [BudgetStatus.COMPLETED]: 'Completed',
            [BudgetStatus.INACTIVE]: 'Inactive',
        };
        return labels[this.status] || 'Unknown';
    }
    isCurrentlyActive() {
        const now = new Date();
        return this.isActive && now >= this.startDate && now <= this.endDate;
    }
    getDaysRemaining() {
        const now = new Date();
        const end = new Date(this.endDate);
        const diffTime = end.getTime() - now.getTime();
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }
    getProgressPercentage(spentAmount) {
        return Math.min((spentAmount / this.amount) * 100, 100);
    }
    isWarningThresholdReached(spentAmount) {
        const percentage = this.getProgressPercentage(spentAmount);
        return percentage >= this.warningThreshold;
    }
    isExceeded(spentAmount) {
        return spentAmount > this.amount;
    }
};
exports.Budget = Budget;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique identifier for the budget' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Budget.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Budget name', example: 'Monthly Food Budget' }),
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Budget.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Budget description', example: 'Budget for food and dining expenses' }),
    (0, typeorm_1.Column)({ nullable: true, type: 'text' }),
    __metadata("design:type", String)
], Budget.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Budget amount', example: 500.00 }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, nullable: false }),
    __metadata("design:type", Number)
], Budget.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Budget period', enum: BudgetPeriod, default: BudgetPeriod.MONTHLY }),
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: BudgetPeriod,
        default: BudgetPeriod.MONTHLY,
    }),
    __metadata("design:type", String)
], Budget.prototype, "period", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Budget status', enum: BudgetStatus, default: BudgetStatus.ACTIVE }),
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: BudgetStatus,
        default: BudgetStatus.ACTIVE,
    }),
    __metadata("design:type", String)
], Budget.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date of the budget period', example: '2024-01-01' }),
    (0, typeorm_1.Column)({ type: 'date', nullable: false }),
    __metadata("design:type", Date)
], Budget.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date of the budget period', example: '2024-01-31' }),
    (0, typeorm_1.Column)({ type: 'date', nullable: false }),
    __metadata("design:type", Date)
], Budget.prototype, "endDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Warning threshold percentage', example: 80 }),
    (0, typeorm_1.Column)({ type: 'int', default: 80 }),
    __metadata("design:type", Number)
], Budget.prototype, "warningThreshold", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether to send notifications when threshold is reached' }),
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], Budget.prototype, "enableNotifications", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the budget is recurring' }),
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Budget.prototype, "isRecurring", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Recurrence pattern if recurring', example: 'monthly' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Budget.prototype, "recurrencePattern", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Color for budget visualization', example: '#4CAF50' }),
    (0, typeorm_1.Column)({ default: '#4CAF50' }),
    __metadata("design:type", String)
], Budget.prototype, "color", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Icon for budget visualization', example: 'wallet' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Budget.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the budget is active' }),
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], Budget.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Date when the budget was created' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Budget.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Date when the budget was last updated' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Budget.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.budgets, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'userId' }),
    __metadata("design:type", user_entity_1.User)
], Budget.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Budget.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => category_entity_1.Category, { onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'categoryId' }),
    __metadata("design:type", category_entity_1.Category)
], Budget.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Budget.prototype, "categoryId", void 0);
exports.Budget = Budget = __decorate([
    (0, typeorm_1.Entity)('budgets')
], Budget);
//# sourceMappingURL=budget.entity.js.map