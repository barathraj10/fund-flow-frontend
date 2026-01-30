import { useState, useEffect } from 'react';
import { Plus, Search, Filter, MoreVertical, Edit2, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import api from '../lib/axios';
import { cn } from '../lib/utils';
import { toast } from 'react-hot-toast';
import TransactionModal from '../components/TransactionModal';

const TransactionsPage = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState(null);
    const [filter, setFilter] = useState('all'); // all, income, expense

    const fetchTransactions = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/transactions');
            setTransactions(data);
        } catch (error) {
            console.error("Failed to fetch transactions", error);
            toast.error("Failed to load transactions");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    const handleAdd = async (data) => {
        try {
            await api.post('/transactions', data);
            toast.success("Transaction added");
            fetchTransactions();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to add transaction");
            throw error;
        }
    };

    const handleEdit = async (data) => {
        try {
            await api.patch(`/transactions/${editingTransaction._id}`, data);
            toast.success("Transaction updated");
            fetchTransactions();
            setEditingTransaction(null);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update transaction");
            throw error;
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this transaction?")) return;
        try {
            await api.delete(`/transactions/${id}`);
            toast.success("Transaction deleted");
            setTransactions(transactions.filter(t => t._id !== id));
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete transaction");
        }
    };

    const openEdit = (transaction) => {
        setEditingTransaction(transaction);
        setIsModalOpen(true);
    };

    const handleClose = () => {
        setIsModalOpen(false);
        setEditingTransaction(null);
    }

    const filteredTransactions = transactions.filter(t => {
        if (filter === 'all') return true;
        return t.type === filter;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-dark">Transactions</h1>
                    <p className="text-gray-500 mt-1">Manage your financial records.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-primary/30 flex items-center gap-2 transition-all"
                >
                    <Plus size={20} />
                    <span>Add Transaction</span>
                </button>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {['all', 'income', 'expense'].map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={cn(
                            "px-4 py-2 rounded-lg text-sm font-medium capitalize whitespace-nowrap transition-all border",
                            filter === f
                                ? "bg-dark text-white border-dark"
                                : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                        )}
                    >
                        {f}
                    </button>
                ))}
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-gray-500">Loading transactions...</div>
                ) : filteredTransactions.length === 0 ? (
                    <div className="p-12 text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                            <Filter size={24} />
                        </div>
                        <h3 className="text-lg font-semibold text-dark mb-1">No transactions found</h3>
                        <p className="text-gray-500">To start tracking, add a new transaction.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {filteredTransactions.map((transaction) => (
                            <div key={transaction._id} className="p-4 sm:p-6 flex items-center justify-between hover:bg-gray-50 transition-colors group">
                                <div className="flex items-center gap-4">
                                    <div className={cn(
                                        "w-12 h-12 rounded-full flex items-center justify-center shrink-0",
                                        transaction.type === 'income' ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                                    )}>
                                        {transaction.type === 'income' ? <ArrowUp size={20} /> : <ArrowDown size={20} />}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-dark">{transaction.category}</p>
                                        <p className="text-sm text-gray-500">{new Date(transaction.createdAt).toLocaleDateString()} • <span className="capitalize">{transaction.division}</span></p>
                                        {transaction.description && <p className="text-xs text-gray-400 mt-0.5">{transaction.description}</p>}
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className={cn(
                                        "font-bold text-lg",
                                        transaction.type === 'income' ? "text-green-600" : "text-red-600"
                                    )}>
                                        {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                                    </span>
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => openEdit(transaction)}
                                            className="p-2 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                                            title="Edit"
                                        >
                                            <Edit2 size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(transaction._id)}
                                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                            title="Delete"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <TransactionModal
                isOpen={isModalOpen}
                onClose={handleClose}
                onSubmit={editingTransaction ? handleEdit : handleAdd}
                editingTransaction={editingTransaction}
            />
        </div>
    );
};

export default TransactionsPage;
