"use client";

import { useEffect, useRef, useState } from "react";
import { CafeTransformationExperience } from "@/lib/CafeTransformationExperience";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroScrollytelling() {
    const containerRef = useRef<HTMLDivElement>(null);
    const fgCanvasRef = useRef<HTMLCanvasElement>(null);
    const experienceRef = useRef<CafeTransformationExperience | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    // Text refs for animation
    const text1Ref = useRef<HTMLHeadingElement>(null);
    const text2Ref = useRef<HTMLHeadingElement>(null);
    const text3Ref = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        if (!fgCanvasRef.current) return;

        const experience = new CafeTransformationExperience(fgCanvasRef.current);
        experienceRef.current = experience;

        experience.loadFrames()
            .then(() => {
                setIsLoaded(true);
                experience.renderInitialFrame();
            })
            .catch((err) => {
                console.error("Failed to load frames:", err);
            });

        return () => {
            experience.destroy();
        };
    }, []);

    useGSAP(() => {
        if (!containerRef.current) return;

        // The entire timeline tied to the 800vh container scroll
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: true, // `true` locks precisely to Lenis physical inertia vs 0.5s double-interpolation
            }
        });

        // 1. Scrub the canvas frames from 0 to 1 over the entire timeline
        // We update the class using onUpdate to avoid re-rendering React
        tl.to({}, {
            duration: 1, // Represents 100% of the scroll timeline
            onUpdate: function () {
                if (experienceRef.current) {
                    experienceRef.current.setFrameProgress(this.progress());
                }
            }
        }, 0); // Start at absolute 0 of the scroll timeline

        // 2. Text 1: "YOUR BRAND IS INVISIBLE"
        // Visible initially. Fades out between 20% and 30% of scroll
        tl.to(text1Ref.current, {
            opacity: 0,
            y: -50,
            duration: 0.1,
        }, 0.2);

        // 3. Text 2: "WE REBUILD PERCEPTION"
        // Fades in between 35% and 45%
        tl.fromTo(text2Ref.current, {
            opacity: 0,
            y: 50,
        }, {
            opacity: 1,
            y: 0,
            duration: 0.1,
        }, 0.35);

        // Fades out between 55% and 65%
        tl.to(text2Ref.current, {
            opacity: 0,
            y: -50,
            duration: 0.1,
        }, 0.55);

        // 4. Text 3: "BIGTOPSOCIAL"
        // Fades in between 70% and 80%, stays visible until the end of the scroll block
        tl.fromTo(text3Ref.current, {
            opacity: 0,
            scale: 0.8,
            y: 50,
        }, {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.1,
        }, 0.7);

    }, { scope: containerRef }); // Fire once. The timeline maps scroll position, independent of frames loading

    return (
        <section ref={containerRef} id="hero-scrollytelling" className="relative w-full h-[800vh] bg-brand-black">
            {/* Sticky Container locks the view for 800vh of scrolling */}
            <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">

                {/* Loading overlay mapping */}
                {!isLoaded && (
                    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-brand-black text-brand-white">
                        <div className="font-headline text-2xl animate-pulse tracking-widest leading-none">
                            LOADING EXPERIENCE
                        </div>
                    </div>
                )}

                {/* Primary Full-Screen Canvas */}
                <canvas
                    ref={fgCanvasRef}
                    className="absolute inset-0 w-full h-full z-10"
                    style={{
                        display: "block"
                    }}
                />

                {/* Kinetic Typography Overlay */}
                <div className="absolute inset-0 z-20 flex items-center justify-start pointer-events-none px-6 md:px-12 lg:px-24">

                    <div className="relative w-full max-w-sm md:max-w-xl lg:max-w-2xl h-[400px]">

                        {/* Text 1 Container */}
                        <div className="absolute inset-0 flex flex-col justify-center items-start text-left">
                            <h1
                                ref={text1Ref}
                                className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-brand-white uppercase leading-[0.9] tracking-tighter"
                            >
                                YOUR BRAND IS<br />
                                <span className="text-gray-400">INVISIBLE.</span>
                            </h1>
                        </div>

                        {/* Text 2 Container */}
                        <div className="absolute inset-0 flex flex-col justify-center items-start text-left">
                            <h2
                                ref={text2Ref}
                                className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-brand-white uppercase leading-[0.9] tracking-tighter opacity-0"
                            >
                                WE REBUILD<br />
                                <span className="text-gray-400">PERCEPTION.</span>
                            </h2>
                        </div>

                        {/* Text 3 Container */}
                        <div className="absolute inset-0 flex flex-col justify-center items-start text-left">
                            <h1
                                ref={text3Ref}
                                className="font-headline text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-brand-white uppercase leading-none tracking-tighter opacity-0 origin-left"
                            >
                                BIGTOPSOCIAL
                            </h1>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}
