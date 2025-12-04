import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useHandTracking } from '../hooks/useHandTracking';
import GestureFeedback from './GestureFeedback';

const GestureController: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { gesture, isCameraActive, error, handX, handY } = useHandTracking();

    useEffect(() => {
        if (gesture === 'None') return;

        const path = location.pathname;

        if (gesture === 'SwipeRight') { // Left-to-Right Swipe (Next)
            if (path === '/') navigate('/tracker');
            else if (path === '/tracker') navigate('/manage');
            else if (path === '/manage') navigate('/analytics');
        } else if (gesture === 'SwipeLeft') { // Right-to-Left Swipe (Back)
            if (path === '/tracker') navigate('/');
            else if (path === '/manage') navigate('/tracker');
            else if (path === '/analytics') navigate('/manage');
        }
    }, [gesture, location.pathname, navigate]);

    return (
        <GestureFeedback
            gesture={gesture}
            isCameraActive={isCameraActive}
            error={error}
            handX={handX}
            handY={handY}
        />
    );
};

export default GestureController;
