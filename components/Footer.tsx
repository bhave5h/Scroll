import Link from "next/link";
import Ballpit from "./Ballpit";

export default function Footer() {
    return (
        <footer className="relative w-full h-[600px] md:h-screen min-h-[600px] bg-brand-black text-brand-white overflow-hidden flex flex-col justify-end pb-12 md:pb-20 px-6 md:px-12">

            {/* 3D Ballpit Background */}
            <div className="absolute inset-0 z-0 pointer-events-auto">
                <Ballpit
                    count={150}
                    gravity={0.02}
                    friction={0.9975}
                    wallBounce={0.95}
                    followCursor={true}
                    colors={[0x2a2a2a, 0x111111, 0x050505]} // Sleek monochrome greys transitioning to brand black
                />
            </div>

            {/* Typography Overlay */}
            <div className="relative z-10 w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mix-blend-difference pointer-events-none">
                <div className="flex flex-col gap-6 w-full md:w-auto">
                    <h2 className="font-headline text-5xl md:text-7xl lg:text-8xl max-w-2xl leading-[0.9] tracking-tighter uppercase pointer-events-auto">
                        Ready to Elevate<br />Your Brand?
                    </h2>
                    <a href="mailto:hello@bigtopsocial.com" className="text-xl md:text-2xl underline underline-offset-8 hover:opacity-70 transition-opacity pointer-events-auto">
                        hello@bigtopsocial.com
                    </a>
                </div>

                <div className="flex flex-col gap-2 md:text-right text-lg md:text-xl pointer-events-auto">
                    <span className="font-bold uppercase tracking-widest text-sm mb-4 text-gray-500">Socials</span>
                    <Link href="https://instagram.com" className="hover:opacity-70 transition-opacity">Instagram</Link>
                    <Link href="https://linkedin.com" className="hover:opacity-70 transition-opacity">LinkedIn</Link>
                    <Link href="https://twitter.com" className="hover:opacity-70 transition-opacity">Twitter</Link>
                </div>
            </div>

        </footer>
    );
}
