import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTaskContext, type Category, type Task } from '../context/TaskContext';
import { Plus, Trash2, CheckCircle, Circle, ArrowLeft, ArrowRight, Clock, Tag } from 'lucide-react';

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
    const todaysTasks: Task[] = tasks.filter(t => t.date === today);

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
            padding: '2rem',
            maxWidth: '900px',
            margin: '0 auto',
            paddingBottom: '100px',
        }}>
            {/* Header */}
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '3rem',
                background: 'rgba(255,255,255,0.5)',
                backdropFilter: 'blur(10px)',
                padding: '1rem 2rem',
                borderRadius: '50px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
            }}>
                <motion.button
                    whileHover={{ scale: 1.1, x: -5 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => navigate('/')}
                    style={{ background: 'transparent', color: '#718096', display: 'flex', alignItems: 'center', gap: '5px' }}
                >
                    <ArrowLeft size={24} /> <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Home</span>
                </motion.button>

                <div style={{ textAlign: 'center' }}>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#2d3748', margin: 0 }}>Today's Plan</h1>
                    <p style={{ fontSize: '0.9rem', color: '#a0aec0', marginTop: '0.2rem' }}>{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                </div>

                <motion.button
                    whileHover={{ scale: 1.1, x: 5 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => navigate('/manage')}
                    style={{ background: 'transparent', color: '#718096', display: 'flex', alignItems: 'center', gap: '5px' }}
                >
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Manage</span> <ArrowRight size={24} />
                </motion.button>
            </header>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {timeBlocks.map((block, index) => {
                    const blockTasks = todaysTasks.filter(t => t.timeBlockId === block.id);

                    return (
                        <motion.div
                            key={block.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card"
                            style={{
                                padding: '2rem',
                                borderLeft: `6px solid ${index % 2 === 0 ? '#4fd1c5' : '#f687b3'}`,
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Clock size={20} color="#718096" />
                                    <span style={{ fontWeight: 700, color: '#2d3748', fontSize: '1.2rem' }}>{block.label}</span>
                                </div>
                                <span style={{
                                    background: 'rgba(255,255,255,0.5)',
                                    padding: '0.3rem 0.8rem',
                                    borderRadius: '20px',
                                    fontSize: '0.9rem',
                                    color: '#718096',
                                    fontWeight: 600
                                }}>
                                    {block.startTime} - {block.endTime}
                                </span>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <AnimatePresence>
                                    {blockTasks.map((task) => (
                                        <motion.div
                                            key={task.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '1rem',
                                                padding: '1rem',
                                                background: 'rgba(255,255,255,0.6)',
                                                borderRadius: 'var(--radius-sm)',
                                                boxShadow: '0 2px 5px rgba(0,0,0,0.02)',
                                                transition: 'all 0.2s ease',
                                            }}
                                        >
                                            <motion.button
                                                whileTap={{ scale: 0.8 }}
                                                onClick={() => toggleTask(task.id)}
                                                style={{ color: task.completed ? '#4fd1c5' : '#cbd5e0' }}
                                            >
                                                {task.completed ? <CheckCircle size={24} /> : <Circle size={24} />}
                                            </motion.button>

                                            <div style={{ flex: 1 }}>
                                                <span style={{
                                                    display: 'block',
                                                    fontSize: '1.05rem',
                                                    textDecoration: task.completed ? 'line-through' : 'none',
                                                    color: task.completed ? '#a0aec0' : '#2d3748',
                                                    fontWeight: 500
                                                }}>
                                                    {task.title}
                                                </span>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '4px' }}>
                                                    <Tag size={12} color={CATEGORY_COLORS[task.category]} />
                                                    <span style={{ fontSize: '0.75rem', color: '#a0aec0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                                        {task.category}
                                                    </span>
                                                </div>
                                            </div>

                                            <motion.button
                                                whileHover={{ scale: 1.1, color: '#e53e3e' }}
                                                whileTap={{ scale: 0.9 }}
                                                onClick={() => deleteTask(task.id)}
                                                style={{ color: '#fc8181', opacity: 0.6, padding: '5px' }}
                                            >
                                                <Trash2 size={18} />
                                            </motion.button>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>

                                {/* Add Task Input */}
                                {selectedBlockId === block.id ? (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        style={{
                                            display: 'flex',
                                            gap: '0.8rem',
                                            marginTop: '0.5rem',
                                            background: 'rgba(255,255,255,0.8)',
                                            padding: '0.8rem',
                                            borderRadius: 'var(--radius-sm)',
                                            boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
                                        }}
                                    >
                                        <select
                                            value={selectedCategory}
                                            onChange={(e) => setSelectedCategory(e.target.value as Category)}
                                            style={{
                                                padding: '0.5rem',
                                                borderRadius: 'var(--radius-sm)',
                                                border: '1px solid #e2e8f0',
                                                background: '#fff',
                                                color: '#4a5568',
                                                fontSize: '0.9rem'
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
                                            placeholder="What needs to be done?"
                                            autoFocus
                                            onKeyDown={(e) => e.key === 'Enter' && handleAddTask(block.id)}
                                            style={{
                                                flex: 1,
                                                padding: '0.5rem',
                                                borderRadius: 'var(--radius-sm)',
                                                border: '1px solid #e2e8f0',
                                                outline: 'none',
                                                fontSize: '1rem',
                                                color: '#2d3748'
                                            }}
                                        />
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => handleAddTask(block.id)}
                                            style={{
                                                background: '#4fd1c5',
                                                color: '#fff',
                                                padding: '0.5rem 1.2rem',
                                                borderRadius: 'var(--radius-sm)',
                                                fontWeight: 600,
                                                fontSize: '0.9rem'
                                            }}
                                        >
                                            Add
                                        </motion.button>
                                    </motion.div>
                                ) : (
                                    <motion.button
                                        whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.5)' }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => setSelectedBlockId(block.id)}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '0.5rem',
                                            color: '#718096',
                                            fontSize: '0.95rem',
                                            marginTop: '0.5rem',
                                            background: 'rgba(255,255,255,0.3)',
                                            padding: '0.8rem',
                                            borderRadius: 'var(--radius-sm)',
                                            border: '1px dashed #cbd5e0',
                                            width: '100%'
                                        }}
                                    >
                                        <Plus size={18} /> Add Task
                                    </motion.button>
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
