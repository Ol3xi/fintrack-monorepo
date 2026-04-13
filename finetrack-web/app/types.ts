export type Category = 'Food' | 'Salary' | 'Transport' | 'Shopping';
export type Type =  'income' | 'expense';
export interface Transaction {
    id: string;
    amount: number;
    category: Category;
    type: Type;
    date: string | Date;
}