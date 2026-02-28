"use client";

import { useEffect, useRef, useState } from "react";
import { CafeTransformationExperience } from "@/lib/CafeTransformationExperience";

export default function TransformationCanvas() {
    const fgCanvasRef = useRef<HTMLCanvasElement>(null);
    const experienceRef = useRef<CafeTransformationExperience | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        if (!fgCanvasRef.current) return;

        // Initialize the vanilla JS experience with both React canvas refs
        const experience = new CafeTransformationExperience(fgCanvasRef.current);
        experienceRef.current = experience;

        // Start tracking load progress (simplified for now to just show loaded state)
        experience.loadFrames()
            .then(() => {
                setIsLoaded(true);
                experience.renderInitialFrame();
            })
            .catch((err) => {
                console.error("Failed to load frames:", err);
            });

        // Cleanup on unmount
        return () => {
            experience.destroy();
        };
    }, []);

    return (
        <div className="relative w-full h-full bg-brand-black flex items-center justify-center overflow-hidden">
            {!isLoaded && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-brand-black text-brand-white">
                    <div className="font-headline text-2xl animate-pulse tracking-widest">
                        Loading Experience...
                    </div>
                </div>
            )}

            {/* Single Canvas Architecture */}
            <canvas
                ref={fgCanvasRef}
                className="absolute inset-0 w-full h-full z-10"
                style={{ display: "block" }}
            />
        </div>
    );
}
