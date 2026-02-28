import React from "react";

export const SettingsSection = ({ title, description, children }: { title: string, description: string, children: React.ReactNode }) => (
    <div className="flex flex-col gap-4">
        <div>
            <h3 className="text-lg font-bold text-white">{title}</h3>
            <p className="text-sm text-zinc-500">{description}</p>
        </div>
        <div className="bg-[#151619] border border-[#1A1B1E] rounded-xl p-6">
            {children}
        </div>
    </div>
);

export const ToggleSwitch = ({ label, description, enabled, onChange }: { label: string, description: string, enabled: boolean, onChange: (val: boolean) => void }) => (
    <div className="flex items-center justify-between">
        <div>
            <div className="text-sm font-medium text-white">{label}</div>
            <div className="text-xs text-zinc-500 mt-0.5">{description}</div>
        </div>
        <button
            onClick={() => onChange(!enabled)}
            className={`w-11 h-6 rounded-full transition-colors relative ${enabled ? 'bg-emerald-500' : 'bg-[#2A2B2E]'}`}
        >
            <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${enabled ? 'left-6' : 'left-1'}`} />
        </button>
    </div>
);

export const StyledInput = ({ label, placeholder, type = "text", rightElement, value, onChange, name }: { label: string, placeholder?: string, type?: string, rightElement?: React.ReactNode, value?: string, onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void, name?: string }) => (
    <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-white">{label}</label>
        <div className="relative flex items-center">
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="w-full bg-[#1A1B1E] border border-[#2A2B2E] rounded-lg px-4 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
            />
            {rightElement && (
                <div className="absolute right-4 text-zinc-500">
                    {rightElement}
                </div>
            )}
        </div>
    </div>
);

export const ActionBtn = ({ children, variant = "primary", className = "", onClick }: { children: React.ReactNode, variant?: "primary" | "secondary" | "danger", className?: string, onClick?: () => void }) => {
    const baseStyles = "px-4 py-2 rounded-lg text-sm font-medium transition-colors";
    const variants = {
        primary: "bg-emerald-500 text-[#0A0A0B] hover:bg-emerald-400",
        secondary: "bg-[#1A1B1E] text-white border border-[#2A2B2E] hover:bg-[#2A2B2E]",
        danger: "bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20"
    };

    return (
        <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
            {children}
        </button>
    );
};

export const PillSelector = ({ options, selected, onChange }: { options: string[], selected: string, onChange: (val: string) => void }) => (
    <div className="flex bg-[#1A1B1E] p-1 rounded-lg border border-[#2A2B2E]">
        {options.map((option) => (
            <button
                key={option}
                onClick={() => onChange(option)}
                className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${
                    selected === option
                        ? 'bg-[#2A2B2E] text-white shadow-sm'
                        : 'text-zinc-500 hover:text-white hover:bg-white/5'
                }`}
            >
                {option}
            </button>
        ))}
    </div>
);