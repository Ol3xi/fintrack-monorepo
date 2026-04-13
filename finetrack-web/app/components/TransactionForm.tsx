'use client'
import { useState } from 'react';
import { useTransactionStore } from '../useTransactionStore';
import { Category, Type } from '../types';

const TransactionForm = () => {
    const addTransaction = useTransactionStore((state) => state.addTransaction);
    const [amount, setAmount] = useState<string>('');
    const [category, setCategory] = useState<Category>('Food');
    const [type, setType] = useState<Type>('expense');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!amount || isNaN(Number(amount))) return;

        const newTransaction = {
            id: Math.random().toString(36).substr(2, 9), // Generatore ID semplice
            amount: Number(amount),
            category,
            type,
            date: new Date().toISOString(),
        };

        addTransaction(newTransaction);
        setAmount('');
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-4 mb-10 p-6 bg-gray-900 rounded-xl items-end">
            <div className="flex flex-col gap-2">
                <label className="text-sm text-gray-400">Importo</label>
                <input
                    type="text"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Es: 50"
                    className="bg-gray-800 p-2 rounded border border-gray-700 outline-none focus:border-blue-500"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm text-gray-400">Categoria</label>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="bg-gray-800 p-2 rounded border border-gray-700 text-white outline-none focus:border-blue-500"
                >
                    <option value="Food">Cibo</option>
                    <option value="Salary">Stipendio</option>
                    <option value="Transport">Trasporto</option>
                    <option value="Shopping">Shopping</option>
                </select>
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm text-gray-400">Tipo</label>
                <select
                    value={type}
                    onChange={(e) => setType(e.target.value as Type)}
                    className="bg-gray-800 p-2 rounded border border-gray-700"
                >
                    <option value="income">Entrata</option>
                    <option value="expense">Uscita</option>
                </select>
            </div>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded font-bold transition-colors">
                Aggiungi
            </button>
        </form>
    );
}

export default TransactionForm
