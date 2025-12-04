import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type Category = 'Study' | 'Health' | 'Personal' | 'Work' | 'Other';

export interface Task {
    id: string;
    title: string;
    description?: string;
    category: Category;
    timeBlockId: string;
    completed: boolean;
    date: string; // ISO date string (YYYY-MM-DD)
}

export interface TimeBlock {
    id: string;
    label: string; // e.g., "Morning Routine"
    startTime: string; // "05:00"
    endTime: string; // "07:00"
}

interface TaskContextType {
    tasks: Task[];
    timeBlocks: TimeBlock[];
    addTask: (task: Omit<Task, 'id' | 'completed'>) => void;
    updateTask: (id: string, updates: Partial<Task>) => void;
    deleteTask: (id: string) => void;
    toggleTask: (id: string) => void;
    addTimeBlock: (block: Omit<TimeBlock, 'id'>) => void;
    updateTimeBlock: (id: string, updates: Partial<TimeBlock>) => void;
    deleteTimeBlock: (id: string) => void;
    getTasksForDate: (date: string) => Task[];
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

const DEFAULT_TIME_BLOCKS: TimeBlock[] = [
    { id: '1', label: 'Morning Focus', startTime: '05:00', endTime: '09:00' },
    { id: '2', label: 'Mid-Day Work', startTime: '09:00', endTime: '13:00' },
    { id: '3', label: 'Afternoon Session', startTime: '13:00', endTime: '17:00' },
    { id: '4', label: 'Evening Wind-down', startTime: '17:00', endTime: '21:00' },
];

export const TaskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [tasks, setTasks] = useState<Task[]>(() => {
        const saved = localStorage.getItem('calmday_tasks');
        return saved ? JSON.parse(saved) : [];
    });

    const [timeBlocks, setTimeBlocks] = useState<TimeBlock[]>(() => {
        const saved = localStorage.getItem('calmday_timeblocks');
        return saved ? JSON.parse(saved) : DEFAULT_TIME_BLOCKS;
    });

    useEffect(() => {
        localStorage.setItem('calmday_tasks', JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem('calmday_timeblocks', JSON.stringify(timeBlocks));
    }, [timeBlocks]);

    const addTask = (task: Omit<Task, 'id' | 'completed'>) => {
        const newTask: Task = {
            ...task,
            id: crypto.randomUUID(),
            completed: false,
        };
        setTasks((prev) => [...prev, newTask]);
    };

    const updateTask = (id: string, updates: Partial<Task>) => {
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
    };

    const deleteTask = (id: string) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
    };

    const toggleTask = (id: string) => {
        setTasks((prev) =>
            prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
        );
    };

    const addTimeBlock = (block: Omit<TimeBlock, 'id'>) => {
        const newBlock: TimeBlock = {
            ...block,
            id: crypto.randomUUID(),
        };
        setTimeBlocks((prev) => [...prev, newBlock]);
    };

    const updateTimeBlock = (id: string, updates: Partial<TimeBlock>) => {
        setTimeBlocks((prev) => prev.map((b) => (b.id === id ? { ...b, ...updates } : b)));
    };

    const deleteTimeBlock = (id: string) => {
        setTimeBlocks((prev) => prev.filter((b) => b.id !== id));
    };

    const getTasksForDate = (date: string) => {
        return tasks.filter((t) => t.date === date);
    };

    return (
        <TaskContext.Provider
            value={{
                tasks,
                timeBlocks,
                addTask,
                updateTask,
                deleteTask,
                toggleTask,
                addTimeBlock,
                updateTimeBlock,
                deleteTimeBlock,
                getTasksForDate,
            }}
        >
            {children}
        </TaskContext.Provider>
    );
};

export const useTaskContext = () => {
    const context = useContext(TaskContext);
    if (!context) {
        throw new Error('useTaskContext must be used within a TaskProvider');
    }
    return context;
};
