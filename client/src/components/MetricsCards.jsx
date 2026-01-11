import React from 'react';
import { TrendingUp, Zap, ShieldAlert, Activity, Cpu, Users, MapPin } from 'lucide-react';
import { INDIAN_STATES } from '../lib/simulationEngine';
import { useLanguage } from '../contexts/LanguageContext';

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
    const { t } = useLanguage();
    if (!currentYearResult) return null;

    // --- Calcs for New Metrics (Source: DATA_SOURCES.md) ---
    const scheduledCodes = currentYearResult.electionsScheduled || [];
    const activeStates = INDIAN_STATES.filter(s => scheduledCodes.includes(s.code));

    // Population in active election states
    const activePopulation = activeStates.reduce((sum, s) => sum + s.population, 0);

    // 1 Polling Station per 1200 people approx (ECI 2024 Norm)
    const pollingStations = Math.ceil(activePopulation / 1200);

    // EVMs: 1 set per station + 25% Reserve (VVPAT norms)
    const evmsUsed = Math.ceil(pollingStations * 1.25);

    // Civil Staff: 5 per station (Presiding + 3 Polling + 1 Support/Security) - Source: CEO Delhi
    const civilStaffDeployed = pollingStations * 5;

    // State Police/Home Guards: ~2 per station (Static guard) - Minimal baseline
    const statePoliceDeployed = pollingStations * 2;

    // Total Security = Central (CAPF from Sim) + State Police
    const totalSecurity = currentYearResult.securityPeakDemand + statePoliceDeployed;

    const metrics = [
        {
            label: t('metricGovDays'),
            value: currentYearResult.totalGovernanceDaysGained.toLocaleString(),
            unit: t('unitDays'),
            icon: TrendingUp,
            color: 'emerald',
        },
        {
            label: t('metricSavings'),
            value: `${currentYearResult.cumulativeCostSavings < 0 ? '-' : ''}₹${(Math.abs(currentYearResult.cumulativeCostSavings) / 1000).toFixed(1)}k`,
            unit: t('unitCrores'),
            icon: Zap,
            color: currentYearResult.cumulativeCostSavings >= 0 ? 'amber' : 'red',
        },
        {
            label: t('metricSecurity'),
            value: (totalSecurity / 1000).toFixed(0) + 'k',
            unit: t('unitPersonnel'),
            icon: ShieldAlert,
            color: totalSecurity > 1000000 ? 'red' : 'blue',
        },
        {
            label: t('metricEVMs'),
            value: (evmsUsed / 100000).toFixed(1) + 'L',
            unit: t('unitUnits'),
            icon: Cpu,
            color: 'purple',
        },
        {
            label: t('metricStaff'),
            value: (civilStaffDeployed / 100000).toFixed(1) + 'L',
            unit: t('unitOfficials'),
            icon: Users,
            color: 'blue',
        },
        {
            label: t('metricActiveStates'),
            value: scheduledCodes.length,
            unit: t('unitStates'),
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
