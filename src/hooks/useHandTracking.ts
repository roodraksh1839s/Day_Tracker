import { useEffect, useRef, useState } from 'react';
import { FilesetResolver, GestureRecognizer, type GestureRecognizerResult } from '@mediapipe/tasks-vision';

export type GestureType = 'None' | 'SwipeLeft' | 'SwipeRight';

interface UseHandTrackingResult {
    gesture: GestureType;
    isCameraActive: boolean;
    error: string | null;
    handX: number | null; // Normalized 0-1
    handY: number | null; // Normalized 0-1
}

export const useHandTracking = (): UseHandTrackingResult => {
    const [gesture, setGesture] = useState<GestureType>('None');
    const [isCameraActive, setIsCameraActive] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [handX, setHandX] = useState<number | null>(null);
    const [handY, setHandY] = useState<number | null>(null);

    const videoRef = useRef<HTMLVideoElement | null>(null);
    const recognizerRef = useRef<GestureRecognizer | null>(null);
    const lastVideoTimeRef = useRef(-1);
    const requestRef = useRef<number>(0);

    // Gesture detection state
    const xHistoryRef = useRef<{ x: number, time: number }[]>([]);
    const lastGestureTimeRef = useRef(0);

    useEffect(() => {
        let mounted = true;

        const initialize = async () => {
            try {
                console.log("Initializing MediaPipe Hand Tracking...");
                const vision = await FilesetResolver.forVisionTasks(
                    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.9/wasm"
                );

                if (!mounted) return;

                recognizerRef.current = await GestureRecognizer.createFromOptions(vision, {
                    baseOptions: {
                        modelAssetPath:
                            "https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task",
                        delegate: "GPU"
                    },
                    runningMode: "VIDEO",
                    numHands: 1
                });
                console.log("MediaPipe Initialized Successfully");

                setupCamera();
            } catch (err) {
                console.error("Failed to load MediaPipe:", err);
                if (mounted) setError("Failed to load gesture model. Check console for details.");
            }
        };

        initialize();

        return () => {
            mounted = false;
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
            cancelAnimationFrame(requestRef.current);
        };
    }, []);

    const setupCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });

            if (!videoRef.current) {
                videoRef.current = document.createElement('video');
                videoRef.current.style.display = 'none';
                document.body.appendChild(videoRef.current);
            }

            videoRef.current.srcObject = stream;
            await videoRef.current.play();
            setIsCameraActive(true);

            requestRef.current = requestAnimationFrame(predictWebcam);
        } catch (err) {
            console.error("Camera access denied:", err);
            setError("Camera access denied. Gestures disabled.");
        }
    };

    const predictWebcam = () => {
        if (!videoRef.current || !recognizerRef.current) return;

        const nowInMs = Date.now();
        if (videoRef.current.currentTime !== lastVideoTimeRef.current) {
            lastVideoTimeRef.current = videoRef.current.currentTime;

            const result = recognizerRef.current.recognizeForVideo(videoRef.current, nowInMs);
            processResult(result, nowInMs);
        }

        requestRef.current = requestAnimationFrame(predictWebcam);
    };

    const processResult = (result: GestureRecognizerResult, time: number) => {
        if (result.landmarks && result.landmarks.length > 0) {
            const landmarks = result.landmarks[0];
            // Use wrist (0) or middle finger mcp (9) as center
            const x = landmarks[9].x;
            const y = landmarks[9].y;

            // Mirror X for intuitive interaction
            const mirroredX = 1 - x;

            setHandX(mirroredX);
            setHandY(y);

            detectSwipe(mirroredX, time);
        } else {
            setHandX(null);
            setHandY(null);
            xHistoryRef.current = [];
        }
    };

    const detectSwipe = (currentX: number, time: number) => {
        // Cooldown
        if (time - lastGestureTimeRef.current < 1000) return;

        xHistoryRef.current.push({ x: currentX, time });

        // Keep only recent history (last 300ms)
        xHistoryRef.current = xHistoryRef.current.filter(p => time - p.time < 300);

        if (xHistoryRef.current.length < 5) return;

        const start = xHistoryRef.current[0];
        const end = xHistoryRef.current[xHistoryRef.current.length - 1];

        const diffX = end.x - start.x;
        const threshold = 0.3; // Move 30% of screen width

        if (diffX > threshold) {
            triggerGesture('SwipeRight'); // Left to Right
        } else if (diffX < -threshold) {
            triggerGesture('SwipeLeft'); // Right to Left
        }
    };

    const triggerGesture = (type: GestureType) => {
        setGesture(type);
        lastGestureTimeRef.current = Date.now();

        // Reset gesture after a short delay
        setTimeout(() => setGesture('None'), 1000);
    };

    return { gesture, isCameraActive, error, handX, handY };
};
