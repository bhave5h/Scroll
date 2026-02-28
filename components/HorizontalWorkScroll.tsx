"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        id: "01",
        client: "LUMINA",
        category: "Content Production",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
    },
    {
        id: "02",
        client: "VORTEX",
        category: "Brand Strategy",
        image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2400&auto=format&fit=crop",
    },
    {
        id: "03",
        client: "AURA",
        category: "Social Management",
        image: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=2670&auto=format&fit=crop",
    }
];

export default function HorizontalWorkScroll() {
    const sectionRef = useRef<HTMLElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        if (!sectionRef.current || !scrollContainerRef.current) return;

        const ctx = gsap.context(() => {
            // Calculate total width to scroll based on the number of panels
            const panels = gsap.utils.toArray('.work-panel') as HTMLElement[];
            const totalWidth = scrollContainerRef.current!.scrollWidth - window.innerWidth;

            // Pin the section and animate horizontally
            gsap.to(scrollContainerRef.current, {
                x: -totalWidth,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    pin: true,
                    scrub: true,
                    start: "top top",
                    end: () => `+=${totalWidth}`, // The scroll distance equals the horizontal width
                    invalidateOnRefresh: true, // Recalculates on resize
                }
            });

            // Parallax effect on the images within the panels
            panels.forEach((panel) => {
                const img = panel.querySelector('.work-image');
                if (img) {
                    gsap.to(img, {
                        x: 100, // Move image right slightly as panel moves left
                        ease: "none",
                        scrollTrigger: {
                            trigger: panel,
                            containerAnimation: gsap.getById("horizontalScroll"), // Link to the above tween if named, or just use normal trigger
                            start: "left right",
                            end: "right left",
                            scrub: true,
                        }
                    });
                }
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="work"
            className="h-screen w-full bg-brand-black text-brand-white overflow-hidden relative"
        >
            <div className="absolute top-12 left-6 md:left-12 z-20 mix-blend-difference">
                <h2 ref={textRef} className="font-headline text-5xl md:text-7xl tracking-tighter uppercase">
                    Selected Work
                </h2>
            </div>

            {/* The horizontal scrolling track */}
            <div
                ref={scrollContainerRef}
                className="flex h-full w-[300vw] md:w-[250vw]" // Ensure enough width for all panels
            >
                {projects.map((project, index) => (
                    <div
                        key={project.id}
                        className="work-panel relative h-full w-[100vw] md:w-[80vw] flex-shrink-0 flex items-center justify-center p-6 md:p-24"
                    >
                        <div className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden group">

                            {/* Inner image container for parallax scale */}
                            <div className="work-image absolute inset-[-10%] w-[120%] h-[120%]">
                                <Image
                                    src={project.image}
                                    alt={`Case study for ${project.client}`}
                                    fill
                                    className="object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, 80vw"
                                />
                                {/* Dark overlay */}
                                <div className="absolute inset-0 bg-black/30 transition-opacity duration-700 group-hover:opacity-10" />
                            </div>

                            {/* Kinetic Typography Lockup */}
                            <div className="absolute bottom-8 left-8 md:bottom-16 md:left-16 z-10">
                                <span className="font-bold tracking-widest uppercase text-sm md:text-base mb-4 block text-gray-300">
                                    {project.id} // {project.category}
                                </span>
                                <h3 className="font-headline text-6xl md:text-9xl tracking-tighter uppercase text-white leading-none translate-y-4 opacity-80 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                                    {project.client}
                                </h3>
                            </div>

                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
