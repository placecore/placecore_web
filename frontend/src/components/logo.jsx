const Logo = ({ size = 256, className }) => {
    return (
        <svg width={size} height={size} viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            {/* Paste all the path/circle content here... */}
            <defs>
                <linearGradient id="blueGradient" x1="0" y1="0" x2="256" y2="256" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#2D7FF6" />
                    <stop offset="1" stop-color="#0A59E4" />
                </linearGradient>
            </defs>
            <rect width="256" height="256" rx="60" fill="url(#blueGradient)" />
            <path d="M128 60L52 100L128 140L204 100L128 60Z" stroke="white" stroke-width="12" stroke-linejoin="round" />
            <path d="M178 114V160C178 174.359 155.614 186 128 186C100.386 186 78 174.359 78 160V114" stroke="white" stroke-width="12" stroke-linecap="round" />
            <path d="M204 100V152" stroke="white" stroke-width="12" stroke-linecap="round" />
            <circle cx="204" cy="158" r="8" fill="white" />
        </svg>
    );
};

export default Logo;