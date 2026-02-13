import React from 'react';
import { TrendingUp, Zap, ShieldAlert, Activity, Cpu, Users, MapPin, ChevronDown, ChevronUp, Truck, TrainFront, Home, Info, Plus, Minus, Route as RouteIcon, Droplets, HeartPulse, GraduationCap, Hospital } from 'lucide-react';
import { INDIAN_STATES } from '../lib/simulationEngine';
import { useLanguage } from '../contexts/LanguageContext';

// eslint-disable-next-line no-unused-vars
const MetricCard = ({ label, value, unit, icon: Icon, color, extra }) => {
    const [isExpanded, setIsExpanded] = React.useState(false);
    const [showMore, setShowMore] = React.useState(false);
    const { t } = useLanguage();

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
        <div className={`relative border ${colorMap[color]} backdrop-blur-sm shadow-sm flex flex-col transition-all hover:shadow-md ${isExpanded ? 'row-span-2 h-auto' : 'h-32'}`}>
            <div className="p-4 flex flex-col items-center justify-center text-center gap-2 flex-grow">
                <div className="flex items-center gap-2 mb-1">
                    <Icon className={`w-4 h-4 ${iconColorMap[color]}`} />
                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">{label}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-black tracking-tight leading-none">{value}</h3>
                <span className="text-[10px] font-semibold opacity-60 uppercase">{unit}</span>
            </div>

            {extra && (
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="absolute bottom-1 right-1 p-1 hover:bg-slate-200/50 rounded transition-colors"
                    title={t('expectedImpactTitle')}
                >
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
            )}

            {isExpanded && extra && (
                <div className="px-4 pb-6 pt-2 border-t border-dashed border-emerald-200 animate-in slide-in-from-top-2 duration-300">
                    <div className="flex items-center gap-2 mb-3">
                        <Info size={12} className="text-emerald-600" />
                        <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-tighter">
                            {t('expectedImpactTitle')}
                        </span>
                    </div>
                    <div className="space-y-2">
                        {/* Primary 3 items — always visible */}
                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-emerald-100 rounded text-emerald-700"><Truck size={12} /></div>
                            <div className="text-[10px] leading-tight text-slate-700">
                                <span className="font-bold">{extra.highways} km</span> {t('impactHighways').replace('{value}', '')}
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-blue-100 rounded text-blue-700"><TrainFront size={12} /></div>
                            <div className="text-[10px] leading-tight text-slate-700">
                                <span className="font-bold">{extra.railwayKm} km</span> {t('impactRailway').replace('{value}', '')}
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-amber-100 rounded text-amber-700"><Home size={12} /></div>
                            <div className="text-[10px] leading-tight text-slate-700">
                                <span className="font-bold">{extra.housingUnits}</span> {t('impactHousing').replace('{value}', '')}
                            </div>
                        </div>

                        {/* "More" toggle button */}
                        <button
                            onClick={() => setShowMore(!showMore)}
                            className="w-full flex items-center justify-center gap-1.5 py-1.5 mt-1 rounded-md border border-dashed border-slate-300 hover:border-indigo-400 hover:bg-indigo-50/50 transition-all text-[9px] font-bold uppercase tracking-wider text-slate-500 hover:text-indigo-600"
                        >
                            {showMore ? <Minus size={10} /> : <Plus size={10} />}
                            {showMore ? t('showLess') : t('showMore')}
                        </button>

                        {/* Additional 5 items — visible on "More" click */}
                        {showMore && (
                            <div className="space-y-2 pt-1 animate-in fade-in slide-in-from-top-2 duration-300">
                                <div className="flex items-center gap-3">
                                    <div className="p-1.5 bg-orange-100 rounded text-orange-700"><RouteIcon size={12} /></div>
                                    <div className="text-[10px] leading-tight text-slate-700">
                                        <span className="font-bold">{extra.ruralRoads} km</span> {t('impactRuralRoads').replace('{value}', '')}
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-1.5 bg-cyan-100 rounded text-cyan-700"><Droplets size={12} /></div>
                                    <div className="text-[10px] leading-tight text-slate-700">
                                        <span className="font-bold">{extra.waterConnections}</span> {t('impactWaterTap').replace('{value}', '')}
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-1.5 bg-rose-100 rounded text-rose-700"><HeartPulse size={12} /></div>
                                    <div className="text-[10px] leading-tight text-slate-700">
                                        <span className="font-bold">{extra.healthCards}</span> {t('impactHealthCards').replace('{value}', '')}
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-1.5 bg-violet-100 rounded text-violet-700"><GraduationCap size={12} /></div>
                                    <div className="text-[10px] leading-tight text-slate-700">
                                        <span className="font-bold">{extra.schoolUpgrades}</span> {t('impactSchools').replace('{value}', '')}
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-1.5 bg-teal-100 rounded text-teal-700"><Hospital size={12} /></div>
                                    <div className="text-[10px] leading-tight text-slate-700">
                                        <span className="font-bold">{extra.healthCentres}</span> {t('impactPHCs').replace('{value}', '')}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="mt-4 pt-2 border-t border-slate-100 text-[8px] italic text-slate-400">
                        {t('impactGovDaysBacking')}
                    </div>
                </div>
            )}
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

    // 1 Polling Station per 1000 people (Conservative Peak)
    const pollingStations = Math.ceil(activePopulation / 1000);

    // EVMs: 1 set per station + 25% Reserve (VVPAT norms)
    const evmsUsed = Math.ceil(pollingStations * 1.25);

    // Civil Staff: 5 per station (Presiding + 3 Polling + 1 Support)
    const civilStaffDeployed = pollingStations * 5;

    // Total Security: From Simulation Engine (Already includes State Police + CAPF)
    const totalSecurity = currentYearResult.securityPeakDemand;

    // Daily output rates (national aggregate when govt machinery is NOT frozen by MCC):
    //   - NHAI: ~30 km of 4-lane NH per day (Source: NHAI Annual Report 2023-24)
    //   - Indian Railways: ~15 km of track per day (DFC norms, Rail Vikas Nigam)
    //   - PMAY: ~3,000 housing units approved per day (MoHUA data 2023-24)
    //   - PMGSY Rural Roads: ~40 km of rural roads per day (MoRD Annual Report 2023-24)
    //   - Jal Jeevan Mission: ~1.5 Lakh tap connections per day (JJM Dashboard 2024)
    //   - Ayushman Bharat: ~50,000 health cards issued per day (NHA data 2024)
    //   - PM SHRI Schools: ~50 schools upgraded per day (MoE data 2023-24)
    //   - Primary Health Centres: ~10 new PHCs per day (NHM data 2023-24)
    const govDaysGained = currentYearResult.totalGovernanceDaysGained || 0;

    const metrics = [
        {
            label: t('metricGovDays'),
            value: currentYearResult.totalGovernanceDaysGained.toLocaleString(),
            unit: t('unitDays'),
            icon: TrendingUp,
            color: 'emerald',
            extra: {
                highways: Math.round(govDaysGained * 30).toLocaleString('en-IN'),
                railwayKm: Math.round(govDaysGained * 15).toLocaleString('en-IN'),
                housingUnits: (govDaysGained * 3000).toLocaleString('en-IN', { maximumFractionDigits: 0 }),
                ruralRoads: Math.round(govDaysGained * 40).toLocaleString('en-IN'),
                waterConnections: (govDaysGained * 150000).toLocaleString('en-IN', { maximumFractionDigits: 0 }),
                healthCards: (govDaysGained * 50000).toLocaleString('en-IN', { maximumFractionDigits: 0 }),
                schoolUpgrades: Math.round(govDaysGained * 50).toLocaleString('en-IN'),
                healthCentres: Math.round(govDaysGained * 10).toLocaleString('en-IN'),
            }
        },
        {
            label: t('metricSavings') || 'Exchequer Savings',
            value: `${currentYearResult.cumulativeCostSavings < 0 ? '-' : ''}₹${(Math.abs(currentYearResult.cumulativeCostSavings) / 1000).toFixed(1)}k`,
            unit: t('unitCrores'),
            icon: Zap,
            color: currentYearResult.cumulativeCostSavings >= 0 ? 'amber' : 'red',
        },
        {
            label: t('metricSecurity'),
            value: (totalSecurity / 100000).toFixed(1) + ' L',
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
        <div className="grid grid-cols-2 gap-3 md:gap-4 h-full content-start">
            {metrics.map((metric, idx) => (
                <MetricCard key={idx} {...metric} />
            ))}
        </div>
    );
}
