import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTaskContext, type Category } from '../context/TaskContext';
import { Plus, Trash2, CheckCircle, Circle, ArrowLeft, ArrowRight } from 'lucide-react';

const CATEGORY_COLORS: Record<Category, string> = {
    Study: '#a8d5ba',
    Health: '#f3b0c3',
    Personal: '#9ec1cf',
    Work: '#ffd3b6',
    Other: '#e0e0e0',
};

const DayTrackerPage: React.FC = () => {
    const navigate = useNavigate();
    const { timeBlocks, tasks, addTask, toggleTask, deleteTask } = useTaskContext();
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<Category>('Personal');

    const today = new Date().toISOString().split('T')[0];
    const todaysTasks = tasks.filter(t => t.date === today);

    const handleAddTask = (blockId: string) => {
        if (!newTaskTitle.trim()) return;
        addTask({
            title: newTaskTitle,
            category: selectedCategory,
            timeBlockId: blockId,
            date: today,
        });
        setNewTaskTitle('');
        setSelectedBlockId(null);
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'transparent', // Handled by body gradient
            padding: '2rem',
            maxWidth: '800px',
            margin: '0 auto',
        }}>
            {/* Header */}
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <button onClick={() => navigate('/')} style={{ background: 'transparent', color: '#718096' }}>
                    <ArrowLeft size={24} />
                </button>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-text)' }}>Today's Plan</h1>
                <button onClick={() => navigate('/manage')} style={{ background: 'transparent', color: '#718096' }}>
                    <ArrowRight size={24} />
                </button>
            </header>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {timeBlocks.map((block) => {
                    const blockTasks = todaysTasks.filter(t => t.timeBlockId === block.id);

                    return (
                        <motion.div
                            key={block.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass-card"
                            style={{
                                padding: '1.5rem',
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: '#718096', fontSize: '0.9rem' }}>
                                <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>{block.label}</span>
                                <span>{block.startTime} - {block.endTime}</span>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                <AnimatePresence>
                                    {blockTasks.map((task) => (
                                        <motion.div
                                            key={task.id}
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.8rem',
                                                padding: '0.8rem',
                                                background: 'rgba(255,255,255,0.5)',
                                                borderRadius: 'var(--radius-sm)',
                                                borderLeft: `4px solid ${CATEGORY_COLORS[task.category]}`,
                                            }}
                                        >
                                            <button onClick={() => toggleTask(task.id)} style={{ color: task.completed ? 'var(--color-primary)' : '#cbd5e0' }}>
                                                {task.completed ? <CheckCircle size={20} /> : <Circle size={20} />}
                                            </button>
                                            <span style={{ flex: 1, textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? '#a0aec0' : 'inherit' }}>
                                                {task.title}
                                            </span>
                                            <button onClick={() => deleteTask(task.id)} style={{ color: '#fc8181', opacity: 0.6 }}>
                                                <Trash2 size={18} />
                                            </button>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>

                                {/* Add Task Input */}
                                {selectedBlockId === block.id ? (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}
                                    >
                                        <select
                                            value={selectedCategory}
                                            onChange={(e) => setSelectedCategory(e.target.value as Category)}
                                            style={{
                                                padding: '0.5rem',
                                                borderRadius: 'var(--radius-sm)',
                                                border: '1px solid var(--glass-border)',
                                                background: 'rgba(255,255,255,0.8)',
                                            }}
                                        >
                                            {Object.keys(CATEGORY_COLORS).map(cat => (
                                                <option key={cat} value={cat}>{cat}</option>
                                            ))}
                                        </select>
                                        <input
                                            type="text"
                                            value={newTaskTitle}
                                            onChange={(e) => setNewTaskTitle(e.target.value)}
                                            placeholder="New task..."
                                            autoFocus
                                            onKeyDown={(e) => e.key === 'Enter' && handleAddTask(block.id)}
                                            style={{
                                                flex: 1,
                                                padding: '0.5rem',
                                                borderRadius: 'var(--radius-sm)',
                                                border: '1px solid var(--glass-border)',
                                                background: 'rgba(255,255,255,0.8)',
                                                outline: 'none',
                                            }}
                                        />
                                        <button
                                            onClick={() => handleAddTask(block.id)}
                                            style={{
                                                background: 'var(--color-primary)',
                                                color: '#fff',
                                                padding: '0.5rem 1rem',
                                                borderRadius: 'var(--radius-sm)',
                                            }}
                                        >
                                            Add
                                        </button>
                                    </motion.div>
                                ) : (
                                    <button
                                        onClick={() => setSelectedBlockId(block.id)}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            color: '#a0aec0',
                                            fontSize: '0.9rem',
                                            marginTop: '0.5rem',
                                            background: 'transparent',
                                        }}
                                    >
                                        <Plus size={16} /> Add Task
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default DayTrackerPage;
