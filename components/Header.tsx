import Link from "next/link";

export default function Header() {
    return (
        <header className="w-full py-6 px-6 md:px-12 flex items-center justify-between fixed top-0 z-50 mix-blend-difference text-brand-white">
            <Link href="/" className="font-headline text-2xl md:text-3xl tracking-tighter">
                BIGTOPSOCIAL
            </Link>

            <nav className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-bold">
                <Link href="/#about" className="hover:opacity-70 transition-opacity">About</Link>
                <Link href="/#services" className="hover:opacity-70 transition-opacity">Services</Link>
                <Link href="/#work" className="hover:opacity-70 transition-opacity">Work</Link>
                <Link href="/#team" className="hover:opacity-70 transition-opacity">Team</Link>
                <Link href="/contact" className="hover:opacity-70 transition-opacity">Contact</Link>
            </nav>

            <button className="md:hidden font-headline text-lg uppercase">
                Menu
            </button>
        </header>
    );
}
