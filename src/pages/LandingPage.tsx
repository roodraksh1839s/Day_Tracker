import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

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

    useEffect(() => {
        const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
        setQuote(randomQuote);
    }, []);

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
        }}>
            {/* Animated Background Blobs */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                    x: [0, 100, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    position: 'absolute',
                    top: '-20%',
                    left: '-10%',
                    width: '60vw',
                    height: '60vw',
                    background: 'radial-gradient(circle, rgba(79, 209, 197, 0.3) 0%, transparent 70%)',
                    filter: 'blur(80px)',
                    zIndex: -1,
                }}
            />

            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    x: [0, -50, 0],
                    y: [0, 50, 0],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    position: 'absolute',
                    bottom: '-20%',
                    right: '-10%',
                    width: '50vw',
                    height: '50vw',
                    background: 'radial-gradient(circle, rgba(246, 135, 179, 0.3) 0%, transparent 70%)',
                    filter: 'blur(80px)',
                    zIndex: -1,
                }}
            />

            <div style={{ zIndex: 1, maxWidth: '700px' }}>
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h1 style={{
                        fontSize: '4rem',
                        fontWeight: 800,
                        background: 'linear-gradient(135deg, #2d3748 0%, #4fd1c5 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '0.5rem',
                        letterSpacing: '-0.02em',
                    }}>
                        CalmDay
                    </h1>
                    <p style={{
                        fontSize: '1.5rem',
                        color: '#718096',
                        marginBottom: '3rem',
                        fontWeight: 300,
                    }}>
                        Plan your day with intention and peace.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="glass-card"
                    style={{
                        padding: '3rem',
                        marginBottom: '3rem',
                        position: 'relative',
                    }}
                >
                    <p style={{ fontSize: '1.25rem', fontStyle: 'italic', marginBottom: '1.5rem', color: '#4a5568' }}>
                        "{quote.text}"
                    </p>
                    <p style={{ fontSize: '1rem', color: '#a0aec0', fontWeight: 500 }}>— {quote.author}</p>
                </motion.div>

                <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 10px 20px rgba(79, 209, 197, 0.3)' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('/tracker')}
                    style={{
                        background: 'linear-gradient(135deg, #4fd1c5 0%, #38b2ac 100%)',
                        color: '#fff',
                        padding: '1.2rem 3.5rem',
                        fontSize: '1.2rem',
                        borderRadius: '50px',
                        fontWeight: 600,
                        boxShadow: '0 4px 15px rgba(79, 209, 197, 0.4)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '10px',
                    }}
                >
                    Start My Day <ArrowRight size={20} />
                </motion.button>
            </div>
        </div>
    );
};

export default LandingPage;
