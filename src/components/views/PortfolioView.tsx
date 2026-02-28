import React from "react";
import { usePortfolio } from "../../hooks/usePortfolio";
import { Card } from "../ui/Card";
import { StatCard } from "../ui/StatCard";
import { Wallet, TrendingUp, TrendingDown, Clock, PieChart as PieChartIcon } from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip as RechartsTooltip } from "recharts";
import { TransactionTable } from "../ui/TransactionTable";

export const PortfolioView = () => {
    const { holdings, balance, transactions, isLoading } = usePortfolio();

    const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"];

    const chartData = holdings.map(h => ({
        name: h.symbol.toUpperCase(),
        value: h.amount
    })).filter(h => h.value > 0);

    const totalVolume = transactions.reduce((acc, tx) => acc + (tx.totalUsd || 0), 0);

    const mappedTransactions = transactions.slice(0, 10).map(tx => ({
        id: tx._id,
        hash: tx.hash,
        method: (tx.type === 'buy' ? 'Buy' : 'Sell') as any,
        status: tx.status as any,
        time: new Date(tx.createdAt).toLocaleDateString(),
        value: `${tx.amount} ${tx.symbol?.toUpperCase() || ''}`,
        usdValue: `$${(tx.totalUsd || 0).toLocaleString()}`
    }));

    return (
        <div className="p-8 max-w-7xl mx-auto flex flex-col gap-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-black text-white tracking-tight uppercase">Your Portfolio</h2>
                    <p className="text-zinc-500 mt-1">Real-time overview of your digital assets</p>
                </div>
                <div className="text-right">
                    <div className="text-sm text-zinc-500 uppercase tracking-widest font-bold mb-1">Total Balance</div>
                    <div className="text-4xl font-black text-white font-mono">${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-8">
                {/* Stats */}
                <div className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard title="Total Volume" value={`$${totalVolume.toLocaleString()}`} change={2.5} icon={TrendingUp} />
                    <StatCard title="Active Holdings" value={holdings.filter(h => h.amount > 0).length.toString()} change={0} icon={Wallet} />
                    <StatCard title="Trade Count" value={transactions.length.toString()} change={1.2} icon={Clock} />
                </div>

                {/* Allocation Chart */}
                <div className="col-span-12 lg:col-span-4 row-span-2">
                    <Card>
                        <div className="p-6">
                            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                                <PieChartIcon size={20} className="text-emerald-500" /> Asset Allocation
                            </h3>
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
                                                {chartData.map((_, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                ))}
                                            </Pie>
                                            <RechartsTooltip 
                                                contentStyle={{ backgroundColor: '#151619', border: '1px solid #141414', borderRadius: '8px' }}
                                                itemStyle={{ color: '#fff' }}
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="h-full flex flex-col items-center justify-center text-zinc-600">
                                        <PieChartIcon size={48} className="opacity-20 mb-4" />
                                        <p>No holdings to visualize</p>
                                    </div>
                                )}
                            </div>
                            <div className="mt-6 space-y-3">
                                {chartData.slice(0, 5).map((h, i) => (
                                    <div key={h.name} className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                                            <span className="text-sm font-medium text-zinc-400">{h.name}</span>
                                        </div>
                                        <span className="text-sm font-bold text-white">{h.value.toFixed(4)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Assets Table */}
                <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
                    <Card>
                        <div className="p-0 overflow-hidden">
                            <div className="p-6 border-b border-[#141414] flex justify-between items-center">
                                <h3 className="font-bold text-white">Current Holdings</h3>
                                <button className="text-xs text-emerald-500 font-bold hover:underline">View All</button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-[#0D0E10] text-zinc-500 text-[10px] uppercase font-black">
                                        <tr>
                                            <th className="px-6 py-4 text-left">Asset</th>
                                            <th className="px-6 py-4 text-right">Balance</th>
                                            <th className="px-6 py-4 text-right">Value (Simulated)</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#141414]">
                                        {holdings.filter(h => h.amount > 0).map(h => (
                                            <tr key={h.coinId} className="hover:bg-[#151619] transition-colors group">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-[#1A1B1E] flex items-center justify-center text-xs font-bold text-white">
                                                            {h.symbol.substring(0,2).toUpperCase()}
                                                        </div>
                                                        <span className="font-bold text-white uppercase">{h.symbol}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-right font-mono text-zinc-300">
                                                    {h.amount.toFixed(6)}
                                                </td>
                                                <td className="px-6 py-4 text-right font-mono text-white">
                                                    --
                                                </td>
                                            </tr>
                                        ))}
                                        {holdings.filter(h => h.amount > 0).length === 0 && (
                                            <tr>
                                                <td colSpan={3} className="px-6 py-12 text-center text-zinc-600 italic">
                                                    No assets found in your portfolio.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div className="p-6 border-b border-[#141414] flex justify-between items-center">
                            <h3 className="font-bold text-white">Recent Transactions</h3>
                        </div>
                        <TransactionTable transactions={mappedTransactions} />
                    </Card>
                </div>
            </div>
        </div>
    );
};
