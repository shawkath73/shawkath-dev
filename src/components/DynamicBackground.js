"use client";

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

// Starfield Background - Full screen coverage
function Starfield() {
    const pointsRef = useRef();
    const count = 800; // More particles for full coverage

    const particles = useMemo(() => {
        const positions = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            // Spread particles across entire viewport
            positions[i3] = (Math.random() - 0.5) * 200;
            positions[i3 + 1] = (Math.random() - 0.5) * 200;
            positions[i3 + 2] = (Math.random() - 0.5) * 100;
        }

        return positions;
    }, []);

    useFrame(() => {
        if (pointsRef.current) {
            const positions = pointsRef.current.geometry.attributes.position.array;

            for (let i = 0; i < count; i++) {
                const i3 = i * 3;
                // Slow movement
                positions[i3 + 2] += 0.02;

                // Reset when particle goes too far
                if (positions[i3 + 2] > 50) {
                    positions[i3 + 2] = -50;
                }
            }

            pointsRef.current.geometry.attributes.position.needsUpdate = true;
        }
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={particles}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={1.5}
                color="#ffffff"
                sizeAttenuation={true}
                transparent={true}
                opacity={0.9}
            />
        </points>
    );
}

export default function DynamicBackground() {
    return (
        <div
            className="fixed inset-0 -z-10"
            style={{
                width: '100vw',
                height: '100vh',
                backgroundColor: '#000000'
            }}
        >
            <Canvas
                camera={{ position: [0, 0, 30], fov: 75 }}
                style={{ width: '100%', height: '100%' }}
            >
                <Starfield />
            </Canvas>
        </div>
    );
}
