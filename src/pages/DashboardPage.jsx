import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ArrowUp, ArrowDown, Wallet, Calendar } from 'lucide-react';
import api from '../lib/axios';
import { cn } from '../lib/utils';
import { toast } from 'react-hot-toast';

const StatCard = ({ title, amount, icon: Icon, type }) => {
    const isIncome = type === 'income';
    const isExpense = type === 'expense';

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start justify-between">
            <div>
                <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
                <h3 className="text-2xl font-bold text-dark">
                    ₹{amount.toLocaleString()}
                </h3>
            </div>
            <div className={cn(
                "p-3 rounded-xl",
                isIncome && "bg-green-100 text-green-600",
                isExpense && "bg-red-100 text-red-600",
                type === 'balance' && "bg-blue-100 text-blue-600"
            )}>
                <Icon size={24} />
            </div>
        </div>
    );
}

const DashboardPage = () => {
    const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0 });
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [range, setRange] = useState('month'); // week, month, year

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [summaryRes, categoryRes] = await Promise.all([
                    api.get(`/summary/income-expense?range=${range}`),
                    api.get('/summary/category')
                ]);
                setSummary(summaryRes.data);
                setCategories(categoryRes.data);
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
                toast.error("Failed to load dashboard data");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [range]);

    // Data for charts
    const chartData = [
        { name: 'Income', amount: summary.income },
        { name: 'Expense', amount: summary.expense },
    ];

    const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6'];

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-dark">Financial Overview</h1>
                    <p className="text-gray-500 mt-1">Track your income and spendings efficiently.</p>
                </div>
                <div className="flex bg-white rounded-xl p-1 shadow-sm border border-gray-100 w-fit">
                    {['week', 'month', 'year'].map((r) => (
                        <button
                            key={r}
                            onClick={() => setRange(r)}
                            className={cn(
                                "px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all",
                                range === r ? "bg-primary text-white shadow-md shadow-primary/20" : "text-gray-500 hover:text-dark hover:bg-gray-50"
                            )}
                        >
                            {r}
                        </button>
                    ))}
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Total Income" amount={summary.income} icon={ArrowUp} type="income" />
                <StatCard title="Total Expenses" amount={summary.expense} icon={ArrowDown} type="expense" />
                <StatCard title="Total Balance" amount={summary.balance} icon={Wallet} type="balance" />
            </div>

            {/* Charts Section */}
            <div className="">
                {/* Bar Chart */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-lg text-dark mb-6">Income vs Expense</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748b' }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748b' }}
                                    tickFormatter={(value) => `₹${value}`}
                                />
                                <Tooltip
                                    cursor={{ fill: '#f1f5f9' }}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="amount" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={50} >
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.name === 'Income' ? '#10b981' : '#ec4899'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>


            </div>
        </div>
    );
};

export default DashboardPage;
