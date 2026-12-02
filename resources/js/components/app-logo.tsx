export default function AppLogo({ className = '', size = 'small' }: { className?: string; size?: 'small' | 'large' }) {
    const sizeClass = size === 'large' ? 'size-16' : 'size-8';
    return (
        <div className={`flex aspect-square items-center justify-center rounded-md bg-transparent overflow-hidden transition-all duration-200 ${sizeClass} ${className}`}>
            <img src="/logo.png" alt="PPID Bulungan" className="size-full object-contain" />
        </div>
    );
}
