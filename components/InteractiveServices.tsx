"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const servicesData = [
    {
        id: "01",
        title: "Brand Strategy",
        description: "Developing robust foundational structures and actionable roadmaps that align your social presence with overarching business objectives. We build the architecture of your digital identity before laying a single brick of content."
    },
    {
        id: "02",
        title: "Social Media Management",
        description: "End-to-end community building and daily channel operations designed to foster engagement and brand loyalty. We don't just post; we cultivate active, dedicated audiences that champion your brand."
    },
    {
        id: "03",
        title: "Content Production",
        description: "High-fidelity visual storytelling, encompassing photography, videography, and graphic design tailored for digital consumption. Every asset is meticulously crafted to stop the scroll and demand attention."
    },
    {
        id: "04",
        title: "Paid Ads",
        description: "Precision-targeted media buying strategies aimed at maximizing ROAS and acquiring high-value customers at scale. We turn your ad spend into a predictable, scalable revenue engine."
    }
];

export default function InteractiveServices() {
    const sectionRef = useRef<HTMLElement>(null);
    const listRef = useRef<HTMLDivElement>(null);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    useEffect(() => {
        if (!sectionRef.current || !listRef.current) return;

        const items = listRef.current.querySelectorAll('.service-item');

        const ctx = gsap.context(() => {
            // Staggered fade and slide up as the section enters the viewport
            gsap.from(items, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="services"
            ref={sectionRef}
            className="w-full bg-brand-white text-brand-black py-32 md:py-48 px-6 md:px-12"
        >
            <div className="max-w-7xl mx-auto flex flex-col gap-16 md:gap-24">

                <div className="flex flex-col md:flex-row justify-between md:items-end gap-8">
                    <h2 className="font-headline text-5xl md:text-7xl lg:text-8xl tracking-tighter uppercase leading-none">
                        Our Capabilities
                    </h2>
                    <p className="max-w-md text-lg md:text-xl text-gray-500 font-medium">
                        Comprehensive social solutions designed to dominate feeds and drive measurable growth.
                    </p>
                </div>

                {/* Interactive List */}
                <div ref={listRef} className="flex flex-col border-t border-brand-black">
                    {servicesData.map((service, index) => (
                        <div
                            key={service.id}
                            className="service-item group relative border-b border-brand-black py-8 md:py-12 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-12 transition-colors duration-500 hover:bg-brand-black hover:text-brand-white px-4 md:px-8 -mx-4 md:-mx-8"
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12 lg:gap-24 w-full md:w-auto">
                                <span className="font-headline text-2xl md:text-3xl text-gray-400 group-hover:text-gray-500 transition-colors duration-500">
                                    {service.id} //
                                </span>
                                <h3 className="font-headline text-4xl md:text-5xl lg:text-7xl uppercase tracking-tighter w-full md:w-[600px]">
                                    {service.title}
                                </h3>
                            </div>

                            {/* Collapsible/Fading Description */}
                            <div
                                className={`w-full md:w-[400px] lg:w-[500px] text-lg leading-relaxed transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] overflow-hidden
                                    ${hoveredIndex === index ? 'opacity-100 max-h-96 transform translate-y-0' : 'opacity-0 max-h-0 md:max-h-96 md:transform md:translate-y-4'}
                                `}
                            >
                                <p className="text-gray-300 md:text-gray-500 group-hover:text-gray-300 transition-colors duration-500 pt-4 md:pt-0">
                                    {service.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
