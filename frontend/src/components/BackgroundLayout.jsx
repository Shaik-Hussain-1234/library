import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const BackgroundLayout = ({ children }) => {
    const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

    // Mouse tracking motion values
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth springs for fluid motion
    const springConfig = { damping: 25, stiffness: 120, mass: 0.5 };
    const smoothMouseX = useSpring(mouseX, springConfig);
    const smoothMouseY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleResize = () => {
            setWindowSize({ width: window.innerWidth, height: window.innerHeight });
        };

        const handleMouseMove = (e) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, [mouseX, mouseY]);

    return (
        <div className="relative min-h-screen w-full bg-background overflow-hidden selection:bg-accent/30">
            {/* 🚀 Advanced Interactive Mesh Layer */}
            <div className="fixed inset-0 z-0 pointer-events-none">

                {/* Primary Interactive Glow */}
                <motion.div
                    style={{
                        x: smoothMouseX,
                        y: smoothMouseY,
                        translateX: '-50%',
                        translateY: '-50%',
                    }}
                    className="absolute w-[800px] h-[800px] bg-accent/15 blur-[160px] rounded-full mix-blend-screen opacity-50"
                />

                {/* Dynamic Static Blobs (Background) */}
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        rotate: [0, 45, 0],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute -top-[10%] -left-[5%] w-[60%] h-[60%] bg-indigo-600/10 blur-[130px] rounded-full"
                />

                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, -30, 0],
                        opacity: [0.1, 0.3, 0.1],
                    }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2
                    }}
                    className="absolute top-[40%] -right-[10%] w-[50%] h-[50%] bg-purple-600/10 blur-[100px] rounded-full"
                />

                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.1, 0.2, 0.1],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 5
                    }}
                    className="absolute -bottom-[20%] left-[20%] w-[70%] h-[70%] bg-accent/5 blur-[140px] rounded-full"
                />
            </div>

            {/* 🎬 High-Fidelity Noise Texture Overlay */}
            <div
                className="fixed inset-0 z-[1] opacity-[0.04] pointer-events-none mix-blend-overlay"
                style={{
                    backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")',
                    backgroundSize: '200px 200px'
                }}
            />

            {/* 💎 Subtle Global Grid Overlay for "Engineering" look */}
            <div
                className="fixed inset-0 z-[2] opacity-[0.05] pointer-events-none"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
                    `,
                    backgroundSize: '80px 80px'
                }}
            />

            {/* 📟 Professional Scanline Effect for "Command Center" feel */}
            <div className="fixed inset-0 z-[2] pointer-events-none opacity-[0.02] bg-[linear-gradient(to_bottom,transparent_50%,black_50%)] bg-[length:100%_4px]" />

            {/* 📖 Content Layer */}
            <div className="relative z-10 w-full min-h-screen flex flex-col">
                {children}
            </div>

            {/* 🎭 Vignette Effect for depth */}
            <div className="fixed inset-0 z-[3] pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] opacity-60" />
        </div>
    );
};

export default BackgroundLayout;
