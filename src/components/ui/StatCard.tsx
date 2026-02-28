import React from "react";
import { Card } from "./Card";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon?: React.ElementType;
}

export function StatCard({ title, value, change, icon: Icon }: StatCardProps) {
  return (
    <Card className="p-6">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-zinc-500 uppercase tracking-wider font-semibold mb-2">
            {title}
          </p>
          <h3 className="text-2xl font-bold text-white tracking-tight">
            {value}
          </h3>
        </div>
        {Icon && (
          <div className="w-12 h-12 rounded-xl bg-[#1ccb7a]/10 text-[#1ccb7a] flex items-center justify-center">
            <Icon size={24} />
          </div>
        )}
      </div>
      {change !== undefined && (
        <div className={`mt-4 text-sm font-semibold flex items-center gap-1 ${change >= 0 ? "text-emerald-500" : "text-red-500"}`}>
          <span>{change > 0 ? "+" : ""}{change}%</span>
          <span className="text-zinc-500 font-normal">vs last 24h</span>
        </div>
      )}
    </Card>
  );
}