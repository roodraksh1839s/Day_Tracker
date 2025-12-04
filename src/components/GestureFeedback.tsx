import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, CameraOff, ChevronLeft, ChevronRight } from 'lucide-react';
import { type GestureType } from '../hooks/useHandTracking';

interface GestureFeedbackProps {
    gesture: GestureType;
    isCameraActive: boolean;
    error: string | null;
    handX: number | null;
    handY: number | null;
}

const GestureFeedback: React.FC<GestureFeedbackProps> = ({ gesture, isCameraActive, error, handX, handY }) => {

    return (
        <>
            {/* Status Indicator (Bottom Right) */}
            <div style={{
                position: 'fixed',
                bottom: '20px',
                right: '20px',
                background: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(5px)',
                padding: '8px 12px',
                borderRadius: '20px',
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.8rem',
                color: '#666',
                zIndex: 9999,
            }}>
                {error ? (
                    <>
                        <CameraOff size={16} color="#ff6b6b" />
                        <span style={{ color: '#ff6b6b' }}>Camera Disabled</span>
                    </>
                ) : isCameraActive ? (
                    <>
                        <Camera size={16} color="#a8d5ba" />
                        <span>Gesture Active</span>
                    </>
                ) : (
                    <>
                        <CameraOff size={16} />
                        <span>Initializing...</span>
                    </>
                )}
            </div>

            {/* Hand Cursor (Optional - for debugging/feedback) */}
            {handX !== null && handY !== null && (
                <div
                    style={{
                        position: 'fixed',
                        top: `${handY * 100}%`,
                        left: `${handX * 100}%`,
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: 'rgba(168, 213, 186, 0.5)',
                        border: '2px solid #fff',
                        transform: 'translate(-50%, -50%)',
                        pointerEvents: 'none',
                        zIndex: 9998,
                        transition: 'top 0.1s, left 0.1s',
                    }}
                />
            )}

            {/* Gesture Overlay */}
            <AnimatePresence>
                {gesture === 'SwipeRight' && (
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            top: '50%',
                            left: '50px',
                            transform: 'translateY(-50%)',
                            background: 'rgba(0,0,0,0.7)',
                            color: '#fff',
                            padding: '20px',
                            borderRadius: '12px',
                            zIndex: 10000,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px'
                        }}
                    >
                        <ChevronLeft size={32} />
                        <span>Back</span>
                    </motion.div>
                )}

                {gesture === 'SwipeLeft' && (
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            top: '50%',
                            right: '50px',
                            transform: 'translateY(-50%)',
                            background: 'rgba(0,0,0,0.7)',
                            color: '#fff',
                            padding: '20px',
                            borderRadius: '12px',
                            zIndex: 10000,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px'
                        }}
                    >
                        <span>Next</span>
                        <ChevronRight size={32} />
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default GestureFeedback;
