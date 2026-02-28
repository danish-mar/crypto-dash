import React, { useState, useEffect } from "react";
import { SettingsSection, ToggleSwitch, StyledInput, ActionBtn, PillSelector } from "../ui/SettingsComponents";
import { Wallet, ShieldCheck, Zap, LogOut, ChevronDown, Save, RefreshCcw } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const SettingsView = () => {
    const queryClient = useQueryClient();

    // Fetch Settings
    const { data: settings, isLoading } = useQuery({
        queryKey: ["settings"],
        queryFn: async () => {
            const { data } = await axios.get("/api/v1/settings");
            return data;
        },
    });

    const [localSettings, setLocalSettings] = useState<any>(null);

    useEffect(() => {
        if (settings) {
            setLocalSettings(settings);
        }
    }, [settings]);

    const updateMutation = useMutation({
        mutationFn: async (newSettings: any) => {
            const { data } = await axios.post("/api/v1/settings", newSettings);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["settings"] });
            alert("Settings saved successfully!");
        },
        onError: () => {
            alert("Failed to save settings.");
        }
    });

    const handleLogout = () => {
        localStorage.removeItem("token");
        window.location.reload();
    };

    const handleChange = (field: string, value: any) => {
        setLocalSettings((prev: any) => ({ ...prev, [field]: value }));
    };

    if (isLoading || !localSettings) {
        return (
            <div className="p-8 flex items-center justify-center h-[60vh]">
                <RefreshCcw className="animate-spin text-emerald-500" size={32} />
            </div>
        );
    }

    return (
        <div className="p-8 max-w-4xl mx-auto flex flex-col gap-6">
            <div className="mb-4 flex justify-between items-start">
                <div>
                    <h2 className="text-2xl font-bold text-white tracking-tight font-black uppercase tracking-widest">System Settings</h2>
                    <p className="text-sm text-zinc-500 mt-1">Manage your terminal preferences and account security</p>
                </div>
                <ActionBtn variant="danger" className="flex items-center gap-2" onClick={handleLogout}>
                   <LogOut size={16} /> Logout
                </ActionBtn>
            </div>

            {/* Wallet Management Section */}
            <SettingsSection
                title="Account & Wallet"
                description="Manage your connected session and identity."
            >
                <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                            <ShieldCheck size={24} />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-white mb-1">Session ID</div>
                            <div className="text-xs font-mono text-zinc-400 bg-[#1A1B1E] px-3 py-1.5 rounded-md border border-[#2A2B2E] flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                {localSettings.userId?.substring(0, 12)}...
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                        <button className="flex items-center justify-between gap-3 px-4 py-2 bg-[#1A1B1E] border border-[#2A2B2E] rounded-lg text-sm text-white hover:bg-[#2A2B2E] transition-colors">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                <span>Mainnet (Simulated)</span>
                            </div>
                            <ChevronDown size={14} className="text-zinc-500" />
                        </button>
                    </div>
                </div>
            </SettingsSection>

            {/* Trading Preferences Section */}
            <SettingsSection
                title="Trading Preferences"
                description="Configure slippage, gas fees, and network RPC."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-3">
                        <label className="text-sm font-medium text-white uppercase tracking-tighter opacity-50">Slippage Tolerance</label>
                        <PillSelector
                            options={["0.1%", "0.5%", "1.0%", "Custom"]}
                            selected={localSettings.slippage}
                            onChange={(val) => handleChange("slippage", val)}
                        />
                    </div>
                    <div className="flex flex-col gap-3">
                        <label className="text-sm font-medium text-white uppercase tracking-tighter opacity-50">Gas Priority</label>
                        <PillSelector
                            options={["Standard", "Fast", "Instant"]}
                            selected={localSettings.gasPriority}
                            onChange={(val) => handleChange("gasPriority", val)}
                        />
                    </div>
                    <div className="md:col-span-2">
                        <StyledInput
                            label="Custom RPC URL"
                            placeholder="https://mainnet.infura.io/v3/..."
                            type="url"
                            value={localSettings.rpcUrl || ""}
                            onChange={(e) => handleChange("rpcUrl", e.target.value)}
                            rightElement={<Zap size={16} className="text-emerald-500 opacity-50" />}
                        />
                    </div>
                </div>
            </SettingsSection>

            {/* Security Section */}
            <SettingsSection
                title="Security"
                description="Protect your account with additional security measures."
            >
                <div className="flex flex-col gap-6">
                    <ToggleSwitch
                        label="Two-Factor Authentication (2FA)"
                        description="Require an authenticator app code for sensitive actions."
                        enabled={localSettings.twoFactor}
                        onChange={(val) => handleChange("twoFactor", val)}
                    />
                    <div className="h-px bg-[#1A1B1E] w-full" />
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm font-medium text-white">Auto-Lock Timeout</div>
                            <div className="text-xs text-zinc-500 mt-0.5">Session locks after inactivity</div>
                        </div>
                        <div className="w-48">
                            <PillSelector
                                options={["15m", "1h", "Never"]}
                                selected={localSettings.timeout}
                                onChange={(val) => handleChange("timeout", val)}
                            />
                        </div>
                    </div>
                </div>
            </SettingsSection>

            <SettingsSection
                title="Appearance & Notifications"
                description="Customize the terminal interface."
            >
                <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm font-medium text-white">Terminal Theme</div>
                            <div className="text-xs text-zinc-500 mt-0.5">Nexus currently only supports dark mode</div>
                        </div>
                        <div className="w-48">
                            <PillSelector
                                options={["Light", "System", "Dark"]}
                                selected={localSettings.theme}
                                onChange={(val) => handleChange("theme", val)}
                            />
                        </div>
                    </div>
                    <div className="h-px bg-[#1A1B1E] w-full" />
                    <ToggleSwitch
                        label="Desktop Notifications"
                        description="Receive alerts for executed trades and alerts."
                        enabled={localSettings.desktopNotifs}
                        onChange={(val) => handleChange("desktopNotifs", val)}
                    />
                </div>
            </SettingsSection>

            {/* Save Actions */}
            <div className="flex justify-end gap-4 mt-2 mb-12">
                <ActionBtn variant="secondary" onClick={() => setLocalSettings(settings)}>Reset Changes</ActionBtn>
                <ActionBtn variant="primary" className="flex items-center gap-2" onClick={() => updateMutation.mutate(localSettings)}>
                    <Save size={16} /> Save Settings
                </ActionBtn>
            </div>
        </div>
    );
};