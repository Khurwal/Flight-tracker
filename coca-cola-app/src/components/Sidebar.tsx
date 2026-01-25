'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
    const pathname = usePathname();

    const navItems = [
        { name: 'Dashboard', href: '/' },
        { name: 'Customers', href: '/customers' },
        { name: 'Products', href: '/products' },
    ];

    return (
        <div className="w-64 bg-[#F40009] min-h-screen text-white flex flex-col shadow-2xl z-10">
            <div className="p-8 border-b border-white/20">
                <h1 className="text-3xl font-black italic tracking-tighter">Coca-Cola</h1>
                <p className="text-xs uppercase tracking-widest mt-1 opacity-80">Records System</p>
            </div>
            <nav className="flex-1 p-4">
                <ul className="space-y-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <li key={item.name}>
                                <Link
                                    href={item.href}
                                    className={`block px-4 py-3 rounded-lg transition-all duration-300 font-bold ${isActive
                                            ? 'bg-white text-[#F40009] shadow-lg translate-x-2'
                                            : 'hover:bg-white/10 hover:translate-x-1'
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
            <div className="p-8 text-xs text-white/60 text-center">
                © 2026 The Coca-Cola Company
            </div>
        </div>
    );
}
