"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function ContactPage() {
    const leftTextRef = useRef<HTMLDivElement>(null);
    const rightFormRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Initial load animation sequence for the premium feel
        const ctx = gsap.context(() => {
            gsap.fromTo(leftTextRef.current, {
                opacity: 0,
                x: -50
            }, {
                opacity: 1,
                x: 0,
                duration: 1.2,
                ease: "power3.out"
            });

            gsap.fromTo(rightFormRef.current, {
                opacity: 0,
                y: 50
            }, {
                opacity: 1,
                y: 0,
                duration: 1.2,
                delay: 0.3, // Slight stagger
                ease: "power3.out"
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <main className="min-h-screen bg-brand-black text-brand-white pt-32 pb-20 px-6 md:px-12 flex items-center">

            <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start gap-20">

                {/* Left Column: Aggressive Typography */}
                <div
                    ref={leftTextRef}
                    className="w-full lg:w-1/2 flex flex-col gap-12 lg:sticky lg:top-40"
                    style={{ opacity: 0 }} // Pre-hidden for GSAP
                >
                    <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl uppercase leading-[0.85] tracking-tighter">
                        LET&apos;S BUILD<br />
                        <span className="text-gray-400">SOMETHING</span><br />
                        BOLD.
                    </h1>

                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col gap-1">
                            <span className="font-bold uppercase tracking-widest text-sm text-gray-400">Direct Contact</span>
                            <a href="mailto:hello@bigtopsocial.com" className="text-xl md:text-2xl hover:opacity-70 transition-opacity">hello@bigtopsocial.com</a>
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="font-bold uppercase tracking-widest text-sm text-gray-400">Headquarters</span>
                            <p className="text-lg md:text-xl leading-relaxed text-gray-200 cursor-default">
                                123 Content Avenue,<br />
                                Suite 400<br />
                                Los Angeles, CA 90028
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Premium Form Interface */}
                <div
                    ref={rightFormRef}
                    className="w-full lg:w-1/2 lg:pl-12 pt-4 lg:pt-0"
                    style={{ opacity: 0 }} // Pre-hidden for GSAP
                >
                    <form className="w-full flex flex-col gap-12" onSubmit={(e) => e.preventDefault()}>

                        <div className="flex flex-col gap-2 relative group">
                            <label htmlFor="name" className="font-bold uppercase tracking-widest text-xs text-gray-500 transition-colors group-focus-within:text-brand-white">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                required
                                className="w-full bg-transparent border-b border-gray-700 py-3 text-xl md:text-2xl focus:outline-none focus:border-brand-white transition-colors"
                                placeholder="Your full name"
                            />
                        </div>

                        <div className="flex flex-col gap-2 relative group">
                            <label htmlFor="email" className="font-bold uppercase tracking-widest text-xs text-gray-500 transition-colors group-focus-within:text-brand-white">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                required
                                className="w-full bg-transparent border-b border-gray-700 py-3 text-xl md:text-2xl focus:outline-none focus:border-brand-white transition-colors"
                                placeholder="hello@yourcompany.com"
                            />
                        </div>

                        <div className="flex flex-col gap-2 relative group">
                            <label htmlFor="company" className="font-bold uppercase tracking-widest text-xs text-gray-500 transition-colors group-focus-within:text-brand-white">
                                Company (Optional)
                            </label>
                            <input
                                type="text"
                                id="company"
                                className="w-full bg-transparent border-b border-gray-700 py-3 text-xl md:text-2xl focus:outline-none focus:border-brand-white transition-colors"
                                placeholder="Where do you work?"
                            />
                        </div>

                        <div className="flex flex-col gap-2 relative group">
                            <label htmlFor="details" className="font-bold uppercase tracking-widest text-xs text-gray-500 transition-colors group-focus-within:text-brand-white">
                                Project Details
                            </label>
                            <textarea
                                id="details"
                                required
                                rows={4}
                                className="w-full bg-transparent border-b border-gray-700 py-3 text-xl md:text-2xl focus:outline-none focus:border-brand-white transition-colors resize-none"
                                placeholder="Tell us about your brand goals..."
                            />
                        </div>

                        <button
                            type="submit"
                            className="mt-8 self-start px-10 py-5 border border-brand-white font-headline text-2xl uppercase tracking-widest hover:bg-brand-white hover:text-brand-black transition-colors duration-300 group inline-flex items-center gap-4"
                        >
                            Submit Inquiry
                            <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
                        </button>

                    </form>
                </div>

            </div>
        </main>
    );
}
