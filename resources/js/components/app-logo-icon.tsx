import type { ImgHTMLAttributes } from 'react';

export default function AppLogoIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
    return (
        <img
            src="/logo.png"
            alt="PPID Bulungan Logo"
            {...props}
            className={`object-contain ${props.className || ''}`}
        />
    );
}
