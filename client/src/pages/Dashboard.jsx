import React, { useEffect, useContext } from 'react';
import { StudentContext } from '../context/StudentContext';
import { Users, BookOpen, GraduationCap, TrendingUp, Calendar } from 'lucide-react';

const Dashboard = () => {
    const { stats, fetchStats } = useContext(StudentContext);

    useEffect(() => {
        fetchStats();
    }, []);

    const statCards = [
        { label: 'Total Students', value: stats.totalStudents, icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
        { label: 'Courses', value: stats.courseStats?.length, icon: BookOpen, color: 'text-emerald-500', bg: 'bg-emerald-50' },
        { label: 'Avg Per Course', value: (stats.totalStudents / (stats.courseStats?.length || 1)).toFixed(1), icon: TrendingUp, color: 'text-amber-500', bg: 'bg-amber-50' },
        { label: 'System Date', value: new Date().toLocaleDateString(), icon: Calendar, color: 'text-purple-500', bg: 'bg-purple-50' }
    ];

    return (
        <div className="py-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {statCards.map((stat, i) => (
                    <div key={i} className="card p-6 flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-slate-900">{stat.value || 0}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="card p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Course Distribution</h3>
                <div className="space-y-6">
                    {stats.courseStats?.map((stat, i) => (
                        <div key={i}>
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-semibold text-slate-700">{stat._id}</span>
                                <span className="text-sm border border-slate-100 bg-slate-50 px-2 py-0.5 rounded text-slate-500">{stat.count} Students</span>
                            </div>
                            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-primary rounded-full transition-all duration-1000"
                                    style={{ width: `${(stat.count / stats.totalStudents) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                    ))}
                    {(!stats.courseStats || stats.courseStats.length === 0) && (
                        <div className="py-10 text-center text-slate-400 italic">No data available</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
