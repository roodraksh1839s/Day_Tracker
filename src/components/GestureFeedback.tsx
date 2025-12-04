import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, CameraOff, ChevronLeft, ChevronRight, Hand } from 'lucide-react';
import { type GestureType } from '../hooks/useHandTracking';

interface GestureFeedbackProps {
    gesture: GestureType;
    isCameraActive: boolean;
    error: string | null;
    handX: number | null;
    handY: number | null;
}

const GestureFeedback: React.FC<GestureFeedbackProps> = ({ gesture, isCameraActive, error, handX, handY }) => {
    const [showFeedback, setShowFeedback] = useState(false);

    useEffect(() => {
        if (gesture !== 'None') {
            setShowFeedback(true);
            const timer = setTimeout(() => setShowFeedback(false), 1000);
            return () => clearTimeout(timer);
        }
    }, [gesture]);

    if (error) {
        return (
            <div style={{
                position: 'fixed',
                bottom: '20px',
                right: '20px',
                background: '#fff5f5',
                color: '#c53030',
                padding: '10px 15px',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                zIndex: 9999,
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
            }}>
                <CameraOff size={16} />
                {error}
            </div>
        );
    }

    return (
        <>
            {/* Camera Status Indicator */}
            <div style={{
                position: 'fixed',
                bottom: '20px',
                right: '20px',
                background: isCameraActive ? 'rgba(79, 209, 197, 0.1)' : 'rgba(0,0,0,0.05)',
                padding: '8px 12px',
                borderRadius: '20px',
                zIndex: 9999,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                backdropFilter: 'blur(5px)',
                border: '1px solid rgba(255,255,255,0.2)'
            }}>
                {isCameraActive ? (
                    <>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4fd1c5', boxShadow: '0 0 8px #4fd1c5' }} />
                        <Camera size={16} color="#4fd1c5" />
                    </>
                ) : (
                    <>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#cbd5e0' }} />
                        <CameraOff size={16} color="#a0aec0" />
                    </>
                )}
            </div>

            {/* Hand Cursor (Debug/Visualizer) */}
            {isCameraActive && handX !== null && handY !== null && (
                <motion.div
                    animate={{
                        x: handX * window.innerWidth,
                        y: handY * window.innerHeight,
                    }}
                    transition={{ type: 'spring', damping: 25, stiffness: 150 }}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: 'rgba(79, 209, 197, 0.3)',
                        border: '2px solid #4fd1c5',
                        pointerEvents: 'none',
                        zIndex: 9998,
                        transform: 'translate(-50%, -50%)',
                    }}
                />
            )}

            {/* Gesture Feedback Overlay */}
            <AnimatePresence>
                {showFeedback && (
                    <div style={{
                        position: 'fixed',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        zIndex: 10000,
                        pointerEvents: 'none',
                    }}>
                        {gesture === 'SwipeRight' && (
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 50 }}
                                style={{
                                    background: 'rgba(255, 255, 255, 0.9)',
                                    padding: '20px 40px',
                                    borderRadius: '20px',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '15px',
                                    backdropFilter: 'blur(10px)',
                                }}
                            >
                                <Hand size={32} color="#4fd1c5" />
                                <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#2d3748' }}>Next</span>
                                <ChevronRight size={32} color="#4fd1c5" />
                            </motion.div>
                        )}

                        {gesture === 'SwipeLeft' && (
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                style={{
                                    background: 'rgba(255, 255, 255, 0.9)',
                                    padding: '20px 40px',
                                    borderRadius: '20px',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '15px',
                                    backdropFilter: 'blur(10px)',
                                }}
                            >
                                <ChevronLeft size={32} color="#f687b3" />
                                <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#2d3748' }}>Back</span>
                                <Hand size={32} color="#f687b3" />
                            </motion.div>
                        )}
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default GestureFeedback;
