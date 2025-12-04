import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTaskContext, type Category } from '../context/TaskContext';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from 'recharts';

const CATEGORY_COLORS: Record<Category, string> = {
    Study: '#a8d5ba',
    Health: '#f3b0c3',
    Personal: '#9ec1cf',
    Work: '#ffd3b6',
    Other: '#e0e0e0',
};

const AnalyticsPage: React.FC = () => {
    const navigate = useNavigate();
    const { tasks, timeBlocks } = useTaskContext();

    // 1. Completion by Category (Pie Chart)
    const categoryData = Object.keys(CATEGORY_COLORS).map((cat) => {
        const catTasks = tasks.filter((t) => t.category === cat);
        return {
            name: cat,
            value: catTasks.length,
            completed: catTasks.filter((t) => t.completed).length,
        };
    }).filter(d => d.value > 0);

    // 2. Completion by Time Block (Bar Chart)
    const timeBlockData = timeBlocks.map((block) => {
        const blockTasks = tasks.filter((t) => t.timeBlockId === block.id);
        return {
            name: block.label,
            total: blockTasks.length,
            completed: blockTasks.filter((t) => t.completed).length,
        };
    });

    // 3. Daily Completion (Simple aggregation by date)
    const tasksByDate = tasks.reduce((acc, task) => {
        if (!acc[task.date]) {
            acc[task.date] = { date: task.date, total: 0, completed: 0 };
        }
        acc[task.date].total += 1;
        if (task.completed) acc[task.date].completed += 1;
        return acc;
    }, {} as Record<string, { date: string; total: number; completed: number }>);

    const dailyData = Object.values(tasksByDate).sort((a, b) => a.date.localeCompare(b.date)).slice(-7); // Last 7 days

    return (
        <div style={{
            minHeight: '100vh',
            background: 'var(--color-bg)',
            padding: '2rem',
            maxWidth: '1000px',
            margin: '0 auto',
        }}>
            {/* Header */}
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <button onClick={() => navigate('/manage')} style={{ background: 'transparent', color: '#888' }}>
                    <ArrowLeft size={24} />
                </button>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Insights</h1>
                <button onClick={() => navigate('/')} style={{ background: 'transparent', color: '#888' }}>
                    <ArrowRight size={24} />
                </button>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                {/* Category Distribution */}
                <div style={{ background: 'var(--color-card)', padding: '1.5rem', borderRadius: 'var(--radius-md)', boxShadow: '0 4px 20px var(--color-shadow)' }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', fontWeight: 600 }}>Task Categories</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.name as Category]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Time Block Performance */}
                <div style={{ background: 'var(--color-card)', padding: '1.5rem', borderRadius: 'var(--radius-md)', boxShadow: '0 4px 20px var(--color-shadow)' }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', fontWeight: 600 }}>Busy Time Blocks</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={timeBlockData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" hide />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="total" name="Scheduled" fill="#e0e0e0" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="completed" name="Completed" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Daily Progress */}
                <div style={{ background: 'var(--color-card)', padding: '1.5rem', borderRadius: 'var(--radius-md)', boxShadow: '0 4px 20px var(--color-shadow)', gridColumn: '1 / -1' }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', fontWeight: 600 }}>Daily Completion (Last 7 Days)</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dailyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="completed" name="Completed Tasks" fill="var(--color-secondary)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AnalyticsPage;
