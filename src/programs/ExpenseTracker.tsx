import { X } from "lucide-react";
import { useState } from "react"

interface ExpenseTrackerTypes {
    id: number;
    text: string;
    amount: number
}[];

const ExpenseTracker = () => {
    const [lists, setLists] = useState<ExpenseTrackerTypes[]>(() => {
        const savedTransactions = localStorage.getItem("transactions");
        return savedTransactions ? JSON.parse(savedTransactions) : [];
    }); const [text, setText] = useState<string>("");
    const [amount, setAmount] = useState<string>("");

    const balance = lists.map(list => list.amount).reduce((acc, item) => acc + item, 0).toFixed(2);
    const income = lists.filter(list => list.amount > 0).reduce((acc, item) => (acc + item.amount), 0).toFixed(2);
    const expense = Math.abs(lists.filter(list => list.amount < 0).reduce((acc, item) => (acc + item.amount), 0)).toFixed(2);

    const handleAddTransaction = (e: React.FormEvent) => {
        e.preventDefault();
        const newTransaction: ExpenseTrackerTypes = {
            id: Date.now(),
            text: text,
            amount: Number(amount)
        }

        const updatedLists = [...lists, newTransaction];
        setLists(updatedLists);
        localStorage.setItem("transactions", JSON.stringify(updatedLists));
        setText("");
        setAmount("");
    }

    const deleteList = (id: number) => {
        const updatedList = lists.filter(list => list.id !== id);
        setLists(updatedList);
        localStorage.setItem("transactions", JSON.stringify(updatedList));
        alert("Transaction has been deleted!");
    }

    return (
        <div className="flex justify-center items-center min-h-screen w-full bg-slate-100 p-4">
            <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-6">
                {/* Header */}
                <h1 className="text-2xl font-bold text-slate-800 text-center mb-6">Expense Tracker</h1>

                {/* Total Balance */}
                <div className="bg-slate-50 p-4 rounded-xl mb-6 text-center border border-slate-100">
                    <p className="text-slate-500 uppercase text-xs font-semibold tracking-wider">Your Balance</p>
                    <p className="text-3xl font-bold text-slate-900">$ {balance}</p>
                </div>

                {/* Summary Card (Income/Expense) */}
                <div className="flex gap-4 mb-8">
                    <div className="flex-1 bg-green-50 p-4 rounded-xl border border-green-100 text-center">
                        <h3 className="text-green-600 text-sm font-bold uppercase">Income</h3>
                        <p className="text-lg font-bold text-green-700">+ $ {income}</p>
                    </div>
                    <div className="flex-1 bg-red-50 p-4 rounded-xl border border-red-100 text-center">
                        <h3 className="text-red-600 text-sm font-bold uppercase">Expense</h3>
                        <p className="text-lg font-bold text-red-700">- $ {expense}</p>
                    </div>
                </div>

                {/* History / Transaction List */}
                <div className="mb-8">
                    <h3 className="text-lg font-bold text-slate-800 border-b pb-2 mb-4">History</h3>
                    <ul className="space-y-3 max-h-40 overflow-y-auto pr-1">
                        {lists && lists.length > 0 && lists.map((list) => (
                            <li key={list.id} className={`flex justify-between bg-white border-r-4 ${list.amount < 0 ? "border-r-red-500" : "border-r-green-500"} shadow-sm p-3 rounded-lg border border-slate-100`}>
                                <span className="font-medium text-slate-700">${list.text}</span>
                                <span className={`font-bold ${list.amount < 0 ? "text-red-600" : "text-green-600"} flex items-center gap-4`}>${Math.abs(list.amount)}
                                    <span className="text-slate-500 cursor-pointer" onClick={() => deleteList(list.id)}><X /></span>
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Add Transaction Form */}
                <div>
                    <h3 className="text-lg font-bold text-slate-800 border-b pb-2 mb-4">Add New Transaction</h3>
                    <form className="space-y-4" onSubmit={handleAddTransaction}>
                        <div>
                            <label className="block text-sm font-semibold text-slate-600 mb-1">Text</label>
                            <input
                                type="text"
                                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                                placeholder="Enter text..."
                                required
                                onChange={(e) => setText(e.target.value)}
                                value={text}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-600 mb-1">
                                Amount <span className="text-xs font-normal text-slate-400">(negative - expense, positive - income)</span>
                            </label>
                            <input
                                type="number"
                                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                                placeholder="0"
                                required
                                onChange={(e) => setAmount(e.target.value)}
                                value={amount}
                            />
                        </div>

                        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-[0.98] cursor-pointer">
                            Add Transaction
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default ExpenseTracker