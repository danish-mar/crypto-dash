import { motion, AnimatePresence } from "motion/react";
import { Trash2 } from "lucide-react";

import { WatchlistItem } from "../../types";
import { LayoutGrid, BarChart3, Wallet, Settings } from "lucide-react";
import { TabType } from "../../types";

const TABS = [
  { id: "dashboard", icon: LayoutGrid },
  { id: "market", icon: BarChart3 },
  { id: "portfolio", icon: Wallet },
  { id: "settings", icon: Settings },
];

interface SidebarProps {
  activeTab: TabType;
  onChangeTab: (id: TabType) => void;
}

export const Sidebar = ({ activeTab, onChangeTab }: SidebarProps) => {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0A0A0B] border-r border-[#141414] flex flex-col pt-8 z-50">
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-500 flex items-center justify-center font-bold">
          C
        </div>
        <span className="text-xl font-bold text-white tracking-tight">Crypto<span className="text-emerald-500">Dash</span></span>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {TABS.map(({ id, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onChangeTab(id as TabType)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
              activeTab === id
                ? "bg-emerald-500/10 text-emerald-400"
                : "text-zinc-500 hover:text-white hover:bg-white/5"
            }`}
          >
            <Icon size={20} />
            <span className="capitalize">{id}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}