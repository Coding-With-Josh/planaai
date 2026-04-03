import Link from 'next/link'
import { ThemeToggle } from '../ui/theme-toggle';
import { Stars } from 'lucide-react';

export const Navbar = () => {
    return (
        <div className="fixed top-0 left-0 right-0 z-50">
            <div className="w-full h-full flex items-center justify-between px-12 py-6">

                <Link href="/" className='text-xl font-semibold italic font-serif'>
                    Plana AI
                </Link>
                <div className="flex items-center justify-center gap-6">
                    
                    <Link href="/" className='text-sm tracking-tight text-shadow-xs hover:text-shadow-sm text-shadow-[#00FFE5] text-[#00FFE5] font-medium hover:scale-102 active:scale-96 hover:opacity-100 transition-all'>
                        For Students
                        <Stars className='inline size-4 ml-1.5'/>
                    </Link>
                    <Link href="/" className='text-sm opacity-95 tracking-tight font-medium hover:scale-102 active:scale-96 hover:opacity-100 transition-all hover:font-semibold'>
                        Features
                    </Link>
                    <Link href="/" className='text-sm opacity-95 tracking-tight font-medium hover:scale-102 active:scale-96 hover:opacity-100 transition-all hover:font-semibold'>
                        FAQs
                    </Link>
                    <Link href="/" className='text-sm opacity-95 tracking-tight font-medium hover:scale-102 active:scale-96 hover:opacity-100 transition-all hover:font-semibold'>
                        Pricing
                    </Link>
                    <Link href="/" className='text-sm opacity-95 tracking-tight font-medium hover:scale-102 active:scale-96 hover:opacity-100 transition-all hover:font-semibold'>
                        Blog
                    </Link>
                </div>
                <ThemeToggle />
            </div>
        </div>
    );
};