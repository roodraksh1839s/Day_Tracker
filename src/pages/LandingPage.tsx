import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useHandTracking } from '../hooks/useHandTracking';

const QUOTES = [
    { text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
    { text: "Act as if what you do makes a difference. It does.", author: "William James" },
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "Keep your face always toward the sunshine—and shadows will fall behind you.", author: "Walt Whitman" },
];

const LandingPage: React.FC = () => {
    const navigate = useNavigate();
    const [quote, setQuote] = useState(QUOTES[0]);
    const { handX, handY } = useHandTracking();

    // Parallax state
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth out the mouse/hand movement
    const springConfig = { damping: 25, stiffness: 150 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    // Transform for background elements
    const bgX = useTransform(springX, [-0.5, 0.5], ['-5%', '5%']);
    const bgY = useTransform(springY, [-0.5, 0.5], ['-5%', '5%']);

    // Transform for card
    const cardRotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
    const cardRotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);

    useEffect(() => {
        const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
        setQuote(randomQuote);

        const handleMouseMove = (e: MouseEvent) => {
            // Normalize to -0.5 to 0.5
            mouseX.set((e.clientX / window.innerWidth) - 0.5);
            mouseY.set((e.clientY / window.innerHeight) - 0.5);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Update motion values from hand tracking if available
    useEffect(() => {
        if (handX !== null && handY !== null) {
            // handX is already 0-1, map to -0.5 to 0.5
            mouseX.set(handX - 0.5);
            mouseY.set(handY - 0.5);
        }
    }, [handX, handY]);

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            perspective: '1000px',
        }}>
            {/* Animated Background Blobs */}
            <motion.div
                style={{
                    position: 'absolute',
                    top: '-20%',
                    left: '-10%',
                    width: '60vw',
                    height: '60vw',
                    background: 'radial-gradient(circle, rgba(79, 209, 197, 0.2) 0%, transparent 70%)',
                    filter: 'blur(80px)',
                    zIndex: -1,
                    x: bgX,
                    y: bgY,
                }}
            />

            <motion.div
                style={{
                    position: 'absolute',
                    bottom: '-20%',
                    right: '-10%',
                    width: '50vw',
                    height: '50vw',
                    background: 'radial-gradient(circle, rgba(246, 135, 179, 0.2) 0%, transparent 70%)',
                    filter: 'blur(80px)',
                    zIndex: -1,
                    x: useTransform(springX, [-0.5, 0.5], ['5%', '-5%']),
                    y: useTransform(springY, [-0.5, 0.5], ['5%', '-5%']),
                }}
            />

            {/* Content */}
            <div style={{ zIndex: 1, maxWidth: '700px', width: '100%' }}>
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '0.5rem' }}>
                        <Sparkles size={32} color="#4fd1c5" />
                        <h1 style={{
                            fontSize: '4rem',
                            fontWeight: 800,
                            background: 'linear-gradient(135deg, #2d3748 0%, #4fd1c5 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            letterSpacing: '-0.02em',
                            margin: 0,
                        }}>
                            CalmDay
                        </h1>
                    </div>
                    <p style={{
                        fontSize: '1.5rem',
                        color: '#718096',
                        marginBottom: '4rem',
                        fontWeight: 300,
                    }}>
                        Plan your day with intention and peace.
                    </p>
                </motion.div>

                <motion.div
                    style={{
                        rotateX: cardRotateX,
                        rotateY: cardRotateY,
                        transformStyle: 'preserve-3d',
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="glass-card"
                        style={{
                            padding: '3rem',
                            marginBottom: '4rem',
                            position: 'relative',
                            background: 'rgba(255, 255, 255, 0.65)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255, 255, 255, 0.8)',
                            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.05)',
                        }}
                    >
                        <p style={{ fontSize: '1.5rem', fontStyle: 'italic', marginBottom: '1.5rem', color: '#4a5568', fontFamily: 'serif' }}>
                            "{quote.text}"
                        </p>
                        <p style={{ fontSize: '1rem', color: '#a0aec0', fontWeight: 500, letterSpacing: '1px', textTransform: 'uppercase' }}>— {quote.author}</p>

                        {/* Subtle shine effect */}
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.4) 50%, transparent 70%)',
                            pointerEvents: 'none',
                            borderRadius: 'var(--radius-md)',
                        }} />
                    </motion.div>
                </motion.div>

                <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 15px 30px rgba(79, 209, 197, 0.3)' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('/tracker')}
                    style={{
                        background: 'linear-gradient(135deg, #4fd1c5 0%, #38b2ac 100%)',
                        color: '#fff',
                        padding: '1.2rem 4rem',
                        fontSize: '1.3rem',
                        borderRadius: '50px',
                        fontWeight: 600,
                        boxShadow: '0 10px 20px rgba(79, 209, 197, 0.2)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '12px',
                        border: '1px solid rgba(255,255,255,0.2)',
                    }}
                >
                    Start My Day <ArrowRight size={24} />
                </motion.button>

                <div style={{ marginTop: '2rem', opacity: 0.6, fontSize: '0.9rem', color: '#718096' }}>
                    <p>Swipe Right to Start ▶</p>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
