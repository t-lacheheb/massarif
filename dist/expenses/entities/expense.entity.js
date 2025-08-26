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
exports.Expense = exports.PaymentMethod = exports.ExpenseType = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const user_entity_1 = require("../../users/entities/user.entity");
const category_entity_1 = require("../../categories/entities/category.entity");
var ExpenseType;
(function (ExpenseType) {
    ExpenseType["INCOME"] = "income";
    ExpenseType["EXPENSE"] = "expense";
})(ExpenseType || (exports.ExpenseType = ExpenseType = {}));
var PaymentMethod;
(function (PaymentMethod) {
    PaymentMethod["CASH"] = "cash";
    PaymentMethod["CREDIT_CARD"] = "credit_card";
    PaymentMethod["DEBIT_CARD"] = "debit_card";
    PaymentMethod["BANK_TRANSFER"] = "bank_transfer";
    PaymentMethod["DIGITAL_WALLET"] = "digital_wallet";
    PaymentMethod["OTHER"] = "other";
})(PaymentMethod || (exports.PaymentMethod = PaymentMethod = {}));
let Expense = class Expense {
    getFormattedAmount() {
        return this.amount.toFixed(2);
    }
    getExpenseTypeLabel() {
        return this.type === ExpenseType.INCOME ? 'Income' : 'Expense';
    }
    getPaymentMethodLabel() {
        const labels = {
            [PaymentMethod.CASH]: 'Cash',
            [PaymentMethod.CREDIT_CARD]: 'Credit Card',
            [PaymentMethod.DEBIT_CARD]: 'Debit Card',
            [PaymentMethod.BANK_TRANSFER]: 'Bank Transfer',
            [PaymentMethod.DIGITAL_WALLET]: 'Digital Wallet',
            [PaymentMethod.OTHER]: 'Other',
        };
        return labels[this.paymentMethod] || 'Unknown';
    }
    isExpense() {
        return this.type === ExpenseType.EXPENSE;
    }
    isIncome() {
        return this.type === ExpenseType.INCOME;
    }
};
exports.Expense = Expense;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique identifier for the expense' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Expense.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Expense title/description', example: 'Lunch at restaurant' }),
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Expense.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Detailed description of the expense', example: 'Business lunch with client' }),
    (0, typeorm_1.Column)({ nullable: true, type: 'text' }),
    __metadata("design:type", String)
], Expense.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Amount of the expense', example: 25.50 }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, nullable: false }),
    __metadata("design:type", Number)
], Expense.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Type of transaction', enum: ExpenseType, default: ExpenseType.EXPENSE }),
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ExpenseType,
        default: ExpenseType.EXPENSE,
    }),
    __metadata("design:type", String)
], Expense.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Payment method used', enum: PaymentMethod, default: PaymentMethod.CASH }),
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: PaymentMethod,
        default: PaymentMethod.CASH,
    }),
    __metadata("design:type", String)
], Expense.prototype, "paymentMethod", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Date when the expense occurred', example: '2024-01-15' }),
    (0, typeorm_1.Column)({ type: 'date', nullable: false }),
    __metadata("design:type", Date)
], Expense.prototype, "expenseDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Time when the expense occurred', example: '14:30:00' }),
    (0, typeorm_1.Column)({ type: 'time', nullable: true }),
    __metadata("design:type", String)
], Expense.prototype, "expenseTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Location where the expense occurred', example: 'Downtown Mall' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Expense.prototype, "location", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Receipt image URL' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Expense.prototype, "receiptUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether this is a recurring expense' }),
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Expense.prototype, "isRecurring", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Recurrence pattern if recurring', example: 'weekly' }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Expense.prototype, "recurrencePattern", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tags for categorization', example: ['business', 'food'] }),
    (0, typeorm_1.Column)({ type: 'text', array: true, default: [] }),
    __metadata("design:type", Array)
], Expense.prototype, "tags", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the expense is shared with others' }),
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Expense.prototype, "isShared", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Notes or additional information' }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Expense.prototype, "notes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Date when the expense was created' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Expense.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Date when the expense was last updated' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Expense.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.expenses, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'userId' }),
    __metadata("design:type", user_entity_1.User)
], Expense.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Expense.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => category_entity_1.Category, (category) => category.expenses, { onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'categoryId' }),
    __metadata("design:type", category_entity_1.Category)
], Expense.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Expense.prototype, "categoryId", void 0);
exports.Expense = Expense = __decorate([
    (0, typeorm_1.Entity)('expenses')
], Expense);
//# sourceMappingURL=expense.entity.js.map