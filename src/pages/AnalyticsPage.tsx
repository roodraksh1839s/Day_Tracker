import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTaskContext, type Category } from '../context/TaskContext';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { ArrowLeft, TrendingUp, CheckCircle, Activity } from 'lucide-react';

const CATEGORY_COLORS: Record<Category, string> = {
    Study: '#a8d5ba',
    Health: '#f3b0c3',
    Personal: '#9ec1cf',
    Work: '#ffd3b6',
    Other: '#e0e0e0',
};

const AnalyticsPage: React.FC = () => {
    const navigate = useNavigate();
    const { tasks } = useTaskContext();

    // 1. Category Distribution Data
    const categoryData = Object.keys(CATEGORY_COLORS).map(cat => {
        return {
            name: cat,
            value: tasks.filter(t => t.category === cat && t.completed).length
        };
    }).filter(d => d.value > 0);


    // 3. Daily Completion (Mock Data for last 7 days + Today)
    const today = new Date().toISOString().split('T')[0];
    const dailyData = [
        { name: 'Mon', completed: 4 },
        { name: 'Tue', completed: 6 },
        { name: 'Wed', completed: 3 },
        { name: 'Thu', completed: 8 },
        { name: 'Fri', completed: 5 },
        { name: 'Sat', completed: 2 },
        { name: 'Today', completed: tasks.filter(t => t.date === today && t.completed).length },
    ];

    // Summary Stats
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    return (
        <div style={{
            minHeight: '100vh',
            padding: '2rem',
            maxWidth: '1000px',
            margin: '0 auto',
            paddingBottom: '100px',
        }}>
            {/* Header */}
            <header style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '3rem',
                background: 'rgba(255,255,255,0.5)',
                backdropFilter: 'blur(10px)',
                padding: '1rem 2rem',
                borderRadius: '50px',
                gap: '20px'
            }}>
                <motion.button
                    whileHover={{ scale: 1.1, x: -5 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => navigate('/manage')}
                    style={{ background: 'transparent', color: '#718096' }}
                >
                    <ArrowLeft size={24} />
                </motion.button>
                <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#2d3748', margin: 0 }}>Insights & Analytics</h1>
            </header>

            {/* Summary Widgets */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card"
                    style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}
                >
                    <div style={{ background: '#e6fffa', padding: '1rem', borderRadius: '50%', color: '#4fd1c5' }}>
                        <CheckCircle size={32} />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.9rem', color: '#718096', margin: 0 }}>Completion Rate</p>
                        <h3 style={{ fontSize: '2rem', fontWeight: 800, color: '#2d3748', margin: 0 }}>{completionRate}%</h3>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-card"
                    style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}
                >
                    <div style={{ background: '#fff5f5', padding: '1rem', borderRadius: '50%', color: '#fc8181' }}>
                        <Activity size={32} />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.9rem', color: '#718096', margin: 0 }}>Tasks Completed</p>
                        <h3 style={{ fontSize: '2rem', fontWeight: 800, color: '#2d3748', margin: 0 }}>{completedTasks} <span style={{ fontSize: '1rem', color: '#a0aec0', fontWeight: 400 }}>/ {totalTasks}</span></h3>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass-card"
                    style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}
                >
                    <div style={{ background: '#ebf8ff', padding: '1rem', borderRadius: '50%', color: '#63b3ed' }}>
                        <TrendingUp size={32} />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.9rem', color: '#718096', margin: 0 }}>Productivity Streak</p>
                        <h3 style={{ fontSize: '2rem', fontWeight: 800, color: '#2d3748', margin: 0 }}>3 Days</h3>
                    </div>
                </motion.div>
            </div>

            {/* Charts Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>

                {/* Category Distribution */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="glass-card"
                    style={{ padding: '2rem', minHeight: '400px' }}
                >
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#2d3748', marginBottom: '2rem', textAlign: 'center' }}>Focus Distribution</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={categoryData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={100}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {categoryData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.name as Category]} stroke="none" />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ background: 'rgba(255,255,255,0.9)', borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                itemStyle={{ color: '#2d3748', fontWeight: 600 }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                        {categoryData.map((entry) => (
                            <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.85rem', color: '#718096' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: CATEGORY_COLORS[entry.name as Category] }} />
                                {entry.name}
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Weekly Trends */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="glass-card"
                    style={{ padding: '2rem', minHeight: '400px' }}
                >
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#2d3748', marginBottom: '2rem', textAlign: 'center' }}>Weekly Productivity</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={dailyData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#a0aec0', fontSize: 12 }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#a0aec0', fontSize: 12 }} />
                            <Tooltip
                                cursor={{ fill: 'rgba(79, 209, 197, 0.1)' }}
                                contentStyle={{ background: 'rgba(255,255,255,0.9)', borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                            />
                            <Bar dataKey="completed" fill="#4fd1c5" radius={[4, 4, 0, 0]} barSize={30} />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

            </div>
        </div>
    );
};

export default AnalyticsPage;
