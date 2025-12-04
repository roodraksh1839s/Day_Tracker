import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTaskContext, type TimeBlock } from '../context/TaskContext';
import { ArrowLeft, ArrowRight, Trash2, Plus, Edit2, Save, X } from 'lucide-react';

const TaskManagementPage: React.FC = () => {
    const navigate = useNavigate();
    const { tasks, timeBlocks, deleteTask, addTimeBlock, updateTimeBlock, deleteTimeBlock } = useTaskContext();

    const [editingBlockId, setEditingBlockId] = useState<string | null>(null);
    const [editBlockLabel, setEditBlockLabel] = useState('');
    const [editBlockStart, setEditBlockStart] = useState('');
    const [editBlockEnd, setEditBlockEnd] = useState('');

    const [isAddingBlock, setIsAddingBlock] = useState(false);
    const [newBlockLabel, setNewBlockLabel] = useState('');
    const [newBlockStart, setNewBlockStart] = useState('');
    const [newBlockEnd, setNewBlockEnd] = useState('');

    const startEditingBlock = (block: TimeBlock) => {
        setEditingBlockId(block.id);
        setEditBlockLabel(block.label);
        setEditBlockStart(block.startTime);
        setEditBlockEnd(block.endTime);
    };

    const saveBlock = (id: string) => {
        updateTimeBlock(id, {
            label: editBlockLabel,
            startTime: editBlockStart,
            endTime: editBlockEnd,
        });
        setEditingBlockId(null);
    };

    const handleAddBlock = () => {
        if (!newBlockLabel || !newBlockStart || !newBlockEnd) return;
        addTimeBlock({
            label: newBlockLabel,
            startTime: newBlockStart,
            endTime: newBlockEnd,
        });
        setIsAddingBlock(false);
        setNewBlockLabel('');
        setNewBlockStart('');
        setNewBlockEnd('');
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'var(--color-bg)',
            padding: '2rem',
            maxWidth: '800px',
            margin: '0 auto',
        }}>
            {/* Header */}
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <button onClick={() => navigate('/tracker')} style={{ background: 'transparent', color: '#888' }}>
                    <ArrowLeft size={24} />
                </button>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Manage Schedule</h1>
                <button onClick={() => navigate('/analytics')} style={{ background: 'transparent', color: '#888' }}>
                    <ArrowRight size={24} />
                </button>
            </header>

            {/* Time Blocks Section */}
            <section style={{ marginBottom: '3rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Time Blocks</h2>
                    <button
                        onClick={() => setIsAddingBlock(true)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            color: 'var(--color-primary)',
                            background: 'transparent',
                            fontWeight: 600
                        }}
                    >
                        <Plus size={18} /> Add Block
                    </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {isAddingBlock && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{
                                background: '#fff',
                                padding: '1rem',
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid var(--color-primary)',
                                display: 'grid',
                                gridTemplateColumns: '2fr 1fr 1fr auto',
                                gap: '0.5rem',
                                alignItems: 'center'
                            }}
                        >
                            <input
                                placeholder="Label (e.g. Morning Focus)"
                                value={newBlockLabel}
                                onChange={e => setNewBlockLabel(e.target.value)}
                                style={{ padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px' }}
                            />
                            <input
                                type="time"
                                value={newBlockStart}
                                onChange={e => setNewBlockStart(e.target.value)}
                                style={{ padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px' }}
                            />
                            <input
                                type="time"
                                value={newBlockEnd}
                                onChange={e => setNewBlockEnd(e.target.value)}
                                style={{ padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px' }}
                            />
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button onClick={handleAddBlock} style={{ color: 'var(--color-primary)' }}><Save size={20} /></button>
                                <button onClick={() => setIsAddingBlock(false)} style={{ color: '#aaa' }}><X size={20} /></button>
                            </div>
                        </motion.div>
                    )}

                    {timeBlocks.map(block => (
                        <div
                            key={block.id}
                            style={{
                                background: 'var(--color-card)',
                                padding: '1rem',
                                borderRadius: 'var(--radius-sm)',
                                boxShadow: '0 2px 10px var(--color-shadow)',
                                display: 'grid',
                                gridTemplateColumns: '2fr 1fr 1fr auto',
                                gap: '0.5rem',
                                alignItems: 'center'
                            }}
                        >
                            {editingBlockId === block.id ? (
                                <>
                                    <input
                                        value={editBlockLabel}
                                        onChange={e => setEditBlockLabel(e.target.value)}
                                        style={{ padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px' }}
                                    />
                                    <input
                                        type="time"
                                        value={editBlockStart}
                                        onChange={e => setEditBlockStart(e.target.value)}
                                        style={{ padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px' }}
                                    />
                                    <input
                                        type="time"
                                        value={editBlockEnd}
                                        onChange={e => setEditBlockEnd(e.target.value)}
                                        style={{ padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px' }}
                                    />
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button onClick={() => saveBlock(block.id)} style={{ color: 'var(--color-primary)' }}><Save size={20} /></button>
                                        <button onClick={() => setEditingBlockId(null)} style={{ color: '#aaa' }}><X size={20} /></button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <span style={{ fontWeight: 500 }}>{block.label}</span>
                                    <span style={{ color: '#666' }}>{block.startTime}</span>
                                    <span style={{ color: '#666' }}>{block.endTime}</span>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button onClick={() => startEditingBlock(block)} style={{ color: '#aaa' }}><Edit2 size={18} /></button>
                                        <button onClick={() => deleteTimeBlock(block.id)} style={{ color: '#ffb7b2' }}><Trash2 size={18} /></button>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* All Tasks Section */}
            <section>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1rem' }}>All Tasks</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {tasks.length === 0 ? (
                        <p style={{ color: '#aaa', fontStyle: 'italic' }}>No tasks yet.</p>
                    ) : (
                        tasks.map(task => (
                            <div
                                key={task.id}
                                style={{
                                    background: 'var(--color-card)',
                                    padding: '1rem',
                                    borderRadius: 'var(--radius-sm)',
                                    borderLeft: `4px solid var(--color-accent)`,
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}
                            >
                                <div>
                                    <div style={{ fontWeight: 500, textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? '#aaa' : 'inherit' }}>
                                        {task.title}
                                    </div>
                                    <div style={{ fontSize: '0.8rem', color: '#888' }}>
                                        {task.date} • {task.category}
                                    </div>
                                </div>
                                <button onClick={() => deleteTask(task.id)} style={{ color: '#ffb7b2', opacity: 0.6 }}>
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </section>
        </div>
    );
};

export default TaskManagementPage;
