'use client'

import TransactionForm from './TransactionForm';
import { useTransactionStore } from '../useTransactionStore';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface ChartData {
    name: string;
    value: number;
}

export default function Dashboard() {
    const transactions = useTransactionStore((state) => state.transactions);
    const totalIncome = transactions.filter((t) => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
    const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
    const deleteTransaction = useTransactionStore((state) => state.deleteTransaction)
    const balance = totalIncome - totalExpense;
    const INCOME_COLORS = ['#22c55e', '#16a34a', '#15803d']; // Sfumature di verde
    const EXPENSE_COLORS = ['#ef4444', '#f97316', '#db2777', '#fcd34d', '#7e22ce']; // Sfumature per le uscite (rossi, aranci, viola)
    const chartData = transactions.reduce((acc: ChartData[], curr) => {
        const label = `${curr.category} (${curr.type === 'income' ? 'Entrata' : 'Uscita'})`;

        const existing = acc.find(item => item.name === label);
        if (existing) {
            existing.value += curr.amount;
        } else {
            acc.push({ name: label, value: curr.amount });
        }
        return acc;
    }, []);

    return (
        <main className="p-10">
            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                <div style={{ padding: '15px', border: '1px solid #333', borderRadius: '8px' }}>
                    <p>Entrate</p>
                    <h2 style={{ color: '#22c55e' }}>+{totalIncome}€</h2>
                </div>

                <div style={{ padding: '15px', border: '1px solid #333', borderRadius: '8px' }}>
                    <p>Uscite</p>
                    <h2 style={{ color: '#ef4444' }}>-{totalExpense}€</h2>
                </div>

                <div style={{ padding: '15px', border: '1px solid #333', borderRadius: '8px' }}>
                    <p>Saldo Totale</p>
                    <h2>{balance}€</h2>
                </div>
            </div>
            <TransactionForm />
            <h1 className="text-2xl font-bold mb-5">Le mie Transazioni</h1>
            <ul>
                {transactions.map((t) => (
                    <li key={t.id} className="flex justify-between items-center border-b border-gray-800 py-3">
                        <div>
                            <span className="font-medium text-gray-300">{t.category}: </span>
                            <span className={t.type === 'income' ? 'text-green-500' : 'text-red-500'}>
                                {t.type === 'income' ? '+' : '-'}{t.amount}€
                            </span>
                        </div>

                        <button
                            onClick={() => deleteTransaction(t.id)}
                            className="text-xs bg-red-900/30 hover:bg-red-600 text-red-500 hover:text-white px-3 py-1 rounded transition-all"
                        >
                            Elimina
                        </button>
                    </li>
                ))}
            </ul>
            <div className="bg-gray-900 p-6 rounded-xl mb-10 w-full">
                <h3 className="text-gray-400 mb-4 text-sm font-bold uppercase">Distribuzione Spese</h3>
                <div className="h-[300px] w-full">
                    {chartData.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={chartData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {chartData.map((entry, index) => {
                                        const isIncome = entry.name.includes('Entrata');

                                        let cellColor;
                                        if (isIncome) {
                                            cellColor = INCOME_COLORS[index % INCOME_COLORS.length];
                                        } else {
                                            cellColor = EXPENSE_COLORS[index % EXPENSE_COLORS.length];
                                        }

                                        return <Cell key={`cell-${index}`} fill={cellColor} />;
                                    })}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#111', border: 'none', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="h-full flex items-center justify-center text-gray-500 italic">
                            Aggiungi una spesa per vedere il grafico
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}