"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const teamMembers = [
    {
        name: "ELARA VANCE",
        role: "FOUNDER & BRAND STRATEGIST",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop"
    },
    {
        name: "JULIAN REED",
        role: "HEAD OF CONTENT CREATION",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop"
    },
    {
        name: "MARCUS CHEN",
        role: "DIRECTOR OF GROWTH MEDIA",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"
    },
    {
        name: "SOPHIA LOREN",
        role: "COMMUNITY ARCHITECT",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop"
    }
];

export default function TeamSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLHeadingElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current || !gridRef.current || !headerRef.current) return;

        const cards = gridRef.current.querySelectorAll('.team-card');

        const ctx = gsap.context(() => {
            // Header animation
            gsap.from(headerRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });

            // Staggered portrait grid animation
            gsap.from(cards, {
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: "top 85%",
                },
                y: 100,
                opacity: 0,
                duration: 1.2,
                stagger: 0.2,
                ease: "power3.out"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="team"
            ref={sectionRef}
            className="w-full bg-brand-white text-brand-black py-32 md:py-48 px-6 md:px-12"
        >
            <div className="max-w-7xl mx-auto flex flex-col gap-16 md:gap-24">

                <div className="flex flex-col md:flex-row justify-between md:items-end gap-8 border-b border-brand-black pb-12">
                    <h2 ref={headerRef} className="font-headline text-5xl md:text-7xl lg:text-8xl tracking-tighter uppercase leading-none">
                        Our Team
                    </h2>
                    <p className="max-w-sm text-lg text-gray-500 font-medium">
                        The minds behind the disruption. A collective of strategists, creators, and growth hackers.
                    </p>
                </div>

                {/* Team Grid */}
                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                    {teamMembers.map((member, index) => (
                        <div key={index} className="team-card flex flex-col group cursor-pointer">
                            {/* Portrait Container with Hover Effect */}
                            <div className="relative w-full aspect-[3/4] overflow-hidden mb-6 bg-gray-100">
                                <Image
                                    src={member.image}
                                    alt={`Portrait of ${member.name}`}
                                    fill
                                    className="object-cover grayscale transition-transform duration-[1.2s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105 group-hover:grayscale-0"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                />
                            </div>

                            {/* Typography Details */}
                            <h3 className="font-headline text-3xl md:text-4xl tracking-tighter uppercase mb-2 group-hover:text-gray-600 transition-colors duration-300">
                                {member.name}
                            </h3>
                            <span className="font-bold text-xs md:text-sm uppercase tracking-widest text-gray-500">
                                {member.role}
                            </span>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
