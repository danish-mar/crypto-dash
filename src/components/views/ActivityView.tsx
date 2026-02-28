import { useState } from "react";
import { usePortfolio } from "../../hooks/usePortfolio";
import { TransactionTable } from "../ui/TransactionTable";
import { StatCard } from "../ui/StatCard";
import { Card } from "../ui/Card";
import { Activity, ShieldCheck, Zap, Filter } from "lucide-react";

export const ActivityView = () => {
    const { transactions, isLoading } = usePortfolio();
    const [filterMethod, setFilterMethod] = useState("All");

    const filteredTransactions = transactions.filter(tx => 
        filterMethod === "All" || tx.type === filterMethod.toLowerCase()
    ).map(tx => ({
        id: tx._id,
        hash: tx.hash,
        method: (tx.type === 'buy' ? 'Swap' : 'Swap') as any, // Mapping our buy/sell to UI methods
        status: tx.status as any,
        time: new Date(tx.createdAt).toLocaleTimeString(),
        value: `${tx.amount} units`,
        usdValue: `$${(tx.totalUsd || 0).toLocaleString()}`
    }));

    return (
        <div className="p-8 max-w-7xl mx-auto flex flex-col gap-8">
            {/* Activity Stats Header */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Network Load" value="48 Gwei" change={-12.4} icon={Zap} />
                <StatCard title="Total Volume Traded" value={`$${transactions.reduce((acc, tx) => acc + (tx.totalUsd || 0), 0).toLocaleString()}`} change={5.2} icon={Activity} />
                <StatCard title="Successful Trades" value={transactions.length.toString()} change={1.2} icon={ShieldCheck} />
            </div>

            <div className="grid grid-cols-12 gap-8">
                {/* Main Content: Transactions */}
                <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">

                    {/* Header & Filters */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <h2 className="text-2xl font-bold text-white tracking-tight">Your Transactions</h2>

                        <div className="flex items-center gap-3">
                            <div className="relative group flex items-center">
                                <Filter size={16} className="absolute left-3 text-zinc-500" />
                                <select
                                    className="bg-[#151619] border border-[#1A1B1E] text-sm text-white rounded-lg pl-9 pr-8 py-2 appearance-none focus:outline-none focus:border-emerald-500/50 cursor-pointer"
                                    value={filterMethod}
                                    onChange={(e) => setFilterMethod(e.target.value)}
                                >
                                    <option value="All">All Types</option>
                                    <option value="Buy">Buys</option>
                                    <option value="Sell">Sells</option>
                                </select>
                                <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                                    <svg className="fill-current h-4 w-4 text-zinc-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Card>
                        {isLoading ? (
                            <div className="p-12 text-center text-zinc-500">Loading transactions...</div>
                        ) : filteredTransactions.length > 0 ? (
                            <TransactionTable transactions={filteredTransactions} />
                        ) : (
                            <div className="p-12 text-center text-zinc-500">No transactions found.</div>
                        )}
                    </Card>
                </div>
            </div>
        </div>
    );
};
