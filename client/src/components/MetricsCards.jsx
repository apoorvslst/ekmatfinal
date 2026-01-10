import React from 'react';
import { TrendingUp, Zap, ShieldAlert, Activity, Cpu, Users, MapPin } from 'lucide-react';
import { INDIAN_STATES } from '../lib/simulationEngine';

const MetricCard = ({ label, value, unit, icon: Icon, color }) => {
    const colorMap = {
        emerald: 'bg-emerald-500/5 text-emerald-700 border-emerald-200',
        amber: 'bg-amber-500/5 text-amber-700 border-amber-200',
        blue: 'bg-indigo-500/5 text-indigo-700 border-indigo-200',
        red: 'bg-red-500/5 text-red-700 border-red-200',
        purple: 'bg-purple-500/5 text-purple-700 border-purple-200',
        slate: 'bg-slate-500/5 text-slate-700 border-slate-200',
    };

    const iconColorMap = {
        emerald: 'text-emerald-500',
        amber: 'text-amber-500',
        blue: 'text-indigo-500',
        red: 'text-red-500',
        purple: 'text-purple-500',
        slate: 'text-slate-500',
    };

    return (
        <div className={`p-4 border ${colorMap[color]} backdrop-blur-sm shadow-sm flex flex-col items-center justify-center text-center gap-2 transition-all hover:shadow-md h-32`}>
            <div className="flex items-center gap-2 mb-1">
                <Icon className={`w-4 h-4 ${iconColorMap[color]}`} />
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">{label}</span>
            </div>
            <h3 className="text-3xl font-black tracking-tight leading-none">{value}</h3>
            <span className="text-[10px] font-semibold opacity-60 uppercase">{unit}</span>
        </div>
    );
};

export default function MetricsCards({ currentYearResult }) {
    if (!currentYearResult) return null;

    // --- Calcs for New Metrics ---
    const scheduledCodes = currentYearResult.electionsScheduled || [];
    const activeStates = INDIAN_STATES.filter(s => scheduledCodes.includes(s.code));

    // Population in active election states
    const activePopulation = activeStates.reduce((sum, s) => sum + s.population, 0);

    // 1 Polling Station per 1000 people approx
    const pollingStations = Math.ceil(activePopulation / 1000);

    // EVMs: 1 set per station + 20% Reserve
    const evmsUsed = Math.ceil(pollingStations * 1.2);

    // Civil Staff: ~5 per station (Presiding + 3 Polling + Peon) - Teachers/Bank Staff
    const civilStaffDeployed = pollingStations * 5;

    // State Police/Home Guards: ~2 per station (Static guard)
    const statePoliceDeployed = pollingStations * 3;

    // Total Security = Central (from Sim) + State (calculated)
    const totalSecurity = currentYearResult.securityPeakDemand + statePoliceDeployed;

    const metrics = [
        {
            label: 'Governance Days',
            value: currentYearResult.totalGovernanceDaysGained.toLocaleString(),
            unit: 'Days Available',
            icon: TrendingUp,
            color: 'emerald',
        },
        {
            label: 'Est. Savings',
            value: `${currentYearResult.cumulativeCostSavings < 0 ? '-' : ''}₹${(Math.abs(currentYearResult.cumulativeCostSavings) / 1000).toFixed(1)}k`,
            unit: 'Crores INR',
            icon: Zap,
            color: currentYearResult.cumulativeCostSavings >= 0 ? 'amber' : 'red',
        },
        {
            label: 'Total Security',
            value: (totalSecurity / 1000).toFixed(0) + 'k',
            unit: 'CAPF + State Police',
            icon: ShieldAlert,
            color: totalSecurity > 1000000 ? 'red' : 'blue',
        },
        {
            label: 'EVM Units',
            value: (evmsUsed / 100000).toFixed(1) + 'L',
            unit: 'Active Units',
            icon: Cpu,
            color: 'purple',
        },
        {
            label: 'Election Staff',
            value: (civilStaffDeployed / 100000).toFixed(1) + 'L',
            unit: 'Civil Officials',
            icon: Users,
            color: 'blue',
        },
        {
            label: 'Active Polls',
            value: scheduledCodes.length,
            unit: 'States / UTs',
            icon: MapPin,
            color: scheduledCodes.length > 5 ? 'red' : 'slate',
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-4 h-full content-start">
            {metrics.map((metric, idx) => (
                <MetricCard key={idx} {...metric} />
            ))}
        </div>
    );
}
