import { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { api } from '../../lib/axios';

interface ActivityChartProps {
    linkId: string;
}

interface StatDay {
    date: string;
    clicks: number;
    shortDate?: string;
}

interface StatsResponse {
    total: number;
    days: StatDay[];
}

export default function ActivityChart({ linkId }: ActivityChartProps) {
    const [stats, setStats] = useState<StatsResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchStats() {
            try {
                setIsLoading(true);
                const response = await api.get(`/links/${linkId}/stats`);
                const sortedDays = [...response.data.days]

                const formattedDays = sortedDays.map(day => {
                    const dateParts = day.date.split('-');
                    const shortDate = dateParts.length === 3 ? `${dateParts[2]}/${dateParts[1]}` : day.date;
                    return { ...day, shortDate };
                });

                setStats({
                    total: response.data.total,
                    days: formattedDays
                });
            } catch (error) {
                console.error("Erro ao carregar estatísticas do link:", error);
            } finally {
                setIsLoading(false);
            }
        }

        if (linkId) {
            fetchStats();
        }
    }, [linkId]);

    if (isLoading) {
        return (
            <div className="w-full h-72 flex flex-col items-center justify-center bg-zinc-900/50 rounded-2xl border border-zinc-800">
                <svg className="animate-spin w-8 h-8 text-indigo-500 mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="text-zinc-400 text-sm animate-pulse">Buscando estatísticas...</p>
            </div>
        );
    }

    if (!stats || stats.days.length === 0) {
        return (
            <div className="w-full h-72 flex flex-col items-center justify-center bg-zinc-900/50 rounded-2xl border border-zinc-800 text-zinc-500">
                <svg className="w-10 h-10 mb-3 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 13h2.626a2 2 0 001.664-.89l1.42-2.22m0 0l2.67-4.175a2 2 0 011.664-.89h2.956m-9.97 10h9.97M12 17v4m0 0H9m3 0h3"></path>
                </svg>
                <p>O gráfico de dados está indisponível.</p>
            </div>
        );
    }

    return (
        <div className="w-full space-y-6">
            <div className="flex justify-between items-end border-b border-zinc-800 pb-4">
                <div>
                    <h3 className="text-zinc-300 font-medium font-sans">Desempenho nos últimos 7 dias</h3>
                    <p className="text-zinc-500 text-xs mt-1">Evolução diária de cliques no seu link</p>
                </div>
                <div className="text-right">
                    <span className="block text-2xl font-bold text-white leading-none">{stats.total}</span>
                    <span className="text-xs text-indigo-400 font-semibold tracking-wide uppercase">Total Clicks</span>
                </div>
            </div>

            <div className="w-full h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={stats.days}
                        margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis
                            dataKey="shortDate"
                            stroke="#52525b"
                            tick={{ fill: '#a1a1aa', fontSize: 12, fontWeight: 500 }}
                            tickLine={false}
                            axisLine={false}
                            dy={10}
                        />
                        <YAxis
                            stroke="#52525b"
                            tick={{ fill: '#71717a', fontSize: 12 }}
                            tickLine={false}
                            axisLine={false}
                            allowDecimals={false}
                            dx={-10}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#18181b',
                                border: '1px solid #3f3f46',
                                borderRadius: '1rem',
                                color: '#f4f4f5',
                                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
                            }}
                            itemStyle={{ color: '#818cf8', fontWeight: 'bold' }}
                            labelStyle={{ color: '#a1a1aa', marginBottom: '8px' }}
                            cursor={{ stroke: '#52525b', strokeWidth: 1.5, strokeDasharray: "4 4" }}
                        />
                        <Area
                            type="monotone"
                            dataKey="clicks"
                            name="Visualizações"
                            stroke="#818cf8"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorClicks)"
                            activeDot={{ r: 6, fill: '#6366f1', stroke: '#18181b', strokeWidth: 2 }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
