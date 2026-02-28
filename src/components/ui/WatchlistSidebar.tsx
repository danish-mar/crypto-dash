import { motion, AnimatePresence } from "motion/react";
import { Trash2 } from "lucide-react";
import { WatchlistItem } from "../../types";

interface WatchlistSidebarProps {
  items: WatchlistItem[];
  onRemove: (id: string) => void;
}

export const WatchlistSidebar = ({ items, onRemove }: WatchlistSidebarProps) => (
  <div className="flex flex-col gap-2">
    <AnimatePresence>
      {items.map((item) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex justify-between p-3 bg-[#151619] rounded-lg items-center border border-[#141414]"
        >
          <span className="font-semibold text-white">{item.name}</span>
          <button onClick={() => onRemove(item.id)} className="text-zinc-500 hover:text-red-400 transition-colors p-1">
            <Trash2 size={16} />
          </button>
        </motion.div>
      ))}
    </AnimatePresence>
  </div>
);