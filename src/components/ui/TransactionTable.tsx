import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ArrowDownRight, Clock } from "lucide-react";

export interface Transaction {
    id: string;
    hash: string;
    method: "Swap" | "Send" | "Mint" | "Burn" | "Approve";
    status: "Success" | "Pending" | "Failed";
    time: string;
    value: string;
    usdValue: string;
}

interface TransactionTableProps {
    transactions: Transaction[];
}

export const TransactionTable = ({ transactions }: TransactionTableProps) => {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-[#141414]">
                        <th className="px-6 py-4 text-xs text-zinc-500 uppercase">Transaction Hash</th>
                        <th className="px-6 py-4 text-xs text-zinc-500 uppercase">Method</th>
                        <th className="px-6 py-4 text-xs text-zinc-500 uppercase">Status</th>
                        <th className="px-6 py-4 text-xs text-zinc-500 uppercase">Time</th>
                        <th className="px-6 py-4 text-xs text-zinc-500 uppercase text-right">Value</th>
                    </tr>
                </thead>

                <tbody>
                    <AnimatePresence>
                        {transactions.map((tx) => (
                            <motion.tr
                                key={tx.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="hover:bg-[#151619] transition-colors group cursor-pointer border-b border-[#141414] last:border-0"
                            >
                                <td className="px-6 py-4">
                                    <div className="font-mono text-emerald-400 hover:underline cursor-pointer group-hover:text-emerald-300 transition-colors">
                                        {tx.hash.substring(0, 8)}...{tx.hash.substring(tx.hash.length - 6)}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="bg-[#1A1B1E] border border-[#2A2B2E] text-zinc-300 px-3 py-1 rounded-md text-xs font-medium">
                                        {tx.method}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        {tx.status === "Success" && (
                                            <div className="flex items-center gap-1.5 text-emerald-400">
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                                Success
                                            </div>
                                        )}
                                        {tx.status === "Pending" && (
                                            <div className="flex items-center gap-1.5 text-amber-400">
                                                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                                                Pending
                                            </div>
                                        )}
                                        {tx.status === "Failed" && (
                                            <div className="flex items-center gap-1.5 text-red-400">
                                                <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                                                Failed
                                            </div>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-zinc-400 text-sm flex items-center gap-1.5">
                                    <Clock size={14} className="text-zinc-500" />
                                    {tx.time}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="text-white font-medium">{tx.value}</div>
                                    <div className="text-xs text-zinc-500">{tx.usdValue}</div>
                                </td>
                            </motion.tr>
                        ))}
                    </AnimatePresence>
                </tbody>
            </table>
        </div>
    );
};
