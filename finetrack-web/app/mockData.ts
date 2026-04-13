import { Transaction } from "./types";

export const mockTransactions: Transaction [] = [
    {
    id: "1",
    amount: 50,
    category: "Food",
    type: "expense",
    date: "2026-04-10",
  },
  {
    id: "2",
    amount: 2000,
    category: "Salary",
    type: "income",
    date: "2026-04-01",
  },
  {
    id: "3",
    amount: 30,
    category: "Transport",
    type: "expense",
    date: new Date().toISOString(), // Esempio di data dinamica
  }
]