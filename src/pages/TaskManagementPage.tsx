import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTaskContext, type TimeBlock } from '../context/TaskContext';
import { ArrowLeft, Plus, Trash2, Save, ChevronDown, Clock, Edit2, X } from 'lucide-react';

const TaskManagementPage: React.FC = () => {
    const navigate = useNavigate();
    const { timeBlocks, tasks, addTimeBlock, updateTimeBlock, deleteTimeBlock } = useTaskContext();

    // State for new time block
    const [newBlockLabel, setNewBlockLabel] = useState('');
    const [newBlockStart, setNewBlockStart] = useState('');
    const [newBlockEnd, setNewBlockEnd] = useState('');

    // State for editing
    const [editingBlockId, setEditingBlockId] = useState<string | null>(null);
    const [editBlockLabel, setEditBlockLabel] = useState('');
    const [editBlockStart, setEditBlockStart] = useState('');
    const [editBlockEnd, setEditBlockEnd] = useState('');

    // Expanded sections state
    const [expandedBlockId, setExpandedBlockId] = useState<string | null>(null);

    const handleAddBlock = () => {
        if (newBlockLabel && newBlockStart && newBlockEnd) {
            addTimeBlock({
                label: newBlockLabel,
                startTime: newBlockStart,
                endTime: newBlockEnd,
            });
            setNewBlockLabel('');
            setNewBlockStart('');
            setNewBlockEnd('');
        }
    };

    const startEditingBlock = (block: TimeBlock) => {
        setEditingBlockId(block.id);
        setEditBlockLabel(block.label);
        setEditBlockStart(block.startTime);
        setEditBlockEnd(block.endTime);
    };

    const saveBlockEdit = () => {
        if (editingBlockId) {
            updateTimeBlock(editingBlockId, {
                label: editBlockLabel,
                startTime: editBlockStart,
                endTime: editBlockEnd,
            });
            setEditingBlockId(null);
        }
    };

    const toggleExpand = (blockId: string) => {
        setExpandedBlockId(expandedBlockId === blockId ? null : blockId);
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
                    onClick={() => navigate('/tracker')}
                    style={{ background: 'transparent', color: '#718096' }}
                >
                    <ArrowLeft size={24} />
                </motion.button>
                <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#2d3748', margin: 0 }}>Manage Schedule</h1>
            </header>

            {/* Add New Block Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card"
                style={{ padding: '2rem', marginBottom: '3rem', borderLeft: '6px solid #4fd1c5' }}
            >
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#2d3748', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Plus size={20} color="#4fd1c5" /> Add New Time Block
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', alignItems: 'end' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#718096', fontWeight: 600 }}>Label</label>
                        <input
                            type="text"
                            placeholder="e.g., Morning Routine"
                            value={newBlockLabel}
                            onChange={(e) => setNewBlockLabel(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid #e2e8f0',
                                background: 'rgba(255,255,255,0.8)',
                                outline: 'none',
                            }}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#718096', fontWeight: 600 }}>Start Time</label>
                        <input
                            type="time"
                            value={newBlockStart}
                            onChange={(e) => setNewBlockStart(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid #e2e8f0',
                                background: 'rgba(255,255,255,0.8)',
                                outline: 'none',
                            }}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#718096', fontWeight: 600 }}>End Time</label>
                        <input
                            type="time"
                            value={newBlockEnd}
                            onChange={(e) => setNewBlockEnd(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid #e2e8f0',
                                background: 'rgba(255,255,255,0.8)',
                                outline: 'none',
                            }}
                        />
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleAddBlock}
                        style={{
                            background: '#4fd1c5',
                            color: '#fff',
                            padding: '0.8rem',
                            borderRadius: 'var(--radius-sm)',
                            fontWeight: 600,
                            border: 'none',
                            cursor: 'pointer',
                            boxShadow: '0 4px 10px rgba(79, 209, 197, 0.3)',
                        }}
                    >
                        Add Block
                    </motion.button>
                </div>
            </motion.div>

            {/* Existing Blocks List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {timeBlocks.map((block) => (
                    <motion.div
                        key={block.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="glass-card"
                        style={{ overflow: 'hidden' }}
                    >
                        <div style={{
                            padding: '1.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            background: expandedBlockId === block.id ? 'rgba(255,255,255,0.3)' : 'transparent',
                            cursor: 'pointer'
                        }}
                            onClick={() => toggleExpand(block.id)}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <div style={{
                                    background: '#e6fffa',
                                    padding: '10px',
                                    borderRadius: '50%',
                                    color: '#4fd1c5'
                                }}>
                                    <Clock size={24} />
                                </div>
                                <div>
                                    {editingBlockId === block.id ? (
                                        <div onClick={(e) => e.stopPropagation()} style={{ display: 'flex', gap: '10px' }}>
                                            <input
                                                value={editBlockLabel}
                                                onChange={(e) => setEditBlockLabel(e.target.value)}
                                                style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid #cbd5e0' }}
                                            />
                                            <input
                                                type="time"
                                                value={editBlockStart}
                                                onChange={(e) => setEditBlockStart(e.target.value)}
                                                style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid #cbd5e0' }}
                                            />
                                            <input
                                                type="time"
                                                value={editBlockEnd}
                                                onChange={(e) => setEditBlockEnd(e.target.value)}
                                                style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid #cbd5e0' }}
                                            />
                                        </div>
                                    ) : (
                                        <>
                                            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#2d3748', margin: 0 }}>{block.label}</h3>
                                            <p style={{ fontSize: '0.9rem', color: '#718096', margin: 0 }}>{block.startTime} - {block.endTime}</p>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }} onClick={(e) => e.stopPropagation()}>
                                {editingBlockId === block.id ? (
                                    <>
                                        <motion.button whileHover={{ scale: 1.1 }} onClick={saveBlockEdit} style={{ color: '#4fd1c5', background: '#e6fffa', padding: '8px', borderRadius: '8px' }}>
                                            <Save size={18} />
                                        </motion.button>
                                        <motion.button whileHover={{ scale: 1.1 }} onClick={() => setEditingBlockId(null)} style={{ color: '#fc8181', background: '#fff5f5', padding: '8px', borderRadius: '8px' }}>
                                            <X size={18} />
                                        </motion.button>
                                    </>
                                ) : (
                                    <>
                                        <motion.button whileHover={{ scale: 1.1 }} onClick={() => startEditingBlock(block)} style={{ color: '#718096', padding: '8px' }}>
                                            <Edit2 size={18} />
                                        </motion.button>
                                        <motion.button whileHover={{ scale: 1.1 }} onClick={() => deleteTimeBlock(block.id)} style={{ color: '#fc8181', padding: '8px' }}>
                                            <Trash2 size={18} />
                                        </motion.button>
                                        <motion.button
                                            animate={{ rotate: expandedBlockId === block.id ? 180 : 0 }}
                                            onClick={() => toggleExpand(block.id)}
                                            style={{ color: '#a0aec0', padding: '8px' }}
                                        >
                                            <ChevronDown size={20} />
                                        </motion.button>
                                    </>
                                )}
                            </div>
                        </div>

                        <AnimatePresence>
                            {expandedBlockId === block.id && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    style={{ overflow: 'hidden', background: 'rgba(255,255,255,0.4)' }}
                                >
                                    <div style={{ padding: '1.5rem', paddingTop: '0' }}>
                                        <h4 style={{ fontSize: '0.9rem', color: '#718096', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Tasks in this block</h4>
                                        {tasks.filter(t => t.timeBlockId === block.id).length === 0 ? (
                                            <p style={{ color: '#a0aec0', fontStyle: 'italic' }}>No tasks assigned yet.</p>
                                        ) : (
                                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                                {tasks.filter(t => t.timeBlockId === block.id).map(task => (
                                                    <li key={task.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.8rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                                                        <span style={{ color: '#4a5568' }}>{task.title}</span>
                                                        <span style={{ fontSize: '0.8rem', color: '#a0aec0', background: '#edf2f7', padding: '2px 8px', borderRadius: '10px' }}>{task.category}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default TaskManagementPage;
