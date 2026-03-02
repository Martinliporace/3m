import React from 'react';

export const MateTimer = ({ time, maxTime = 15, extraClass = '' }) => {
    // Calculate percentage of water remaining
    // Ensure it stays between 0 and 100
    const percentage = Math.min(100, Math.max(0, (time / maxTime) * 100));

    // Calculate the y position for the "water" rectangle
    // Water should drain from top (y=0) to bottom (y=100) inside the mask
    // If 100% (full), y should be low enough to cover? or use height.
    // Let's use height and position it at the bottom.
    // SVG coords: 0,0 is top-left.
    // We want the rect to fill from bottom up.
    // y = 100 - percentage

    return (
        <div className={`mate-timer-container ${extraClass}`}>
            <svg viewBox="0 0 100 100" className="mate-svg" width="60" height="60">
                <defs>
                    <clipPath id="mate-shape">
                        {/* Simple Mate Gourd Shape */}
                        <path d="M25,30 Q15,30 20,55 Q25,85 50,85 Q75,85 80,55 Q85,30 75,30 Z" />
                    </clipPath>
                </defs>

                {/* Bombilla (Behind) */}
                <line x1="65" y1="40" x2="85" y2="10" stroke="#C0C0C0" strokeWidth="4" strokeLinecap="round" />

                {/* Mate Body Background (Leather/Gourd color) */}
                <path d="M25,30 Q15,30 20,55 Q25,85 50,85 Q75,85 80,55 Q85,30 75,30 Z" fill="#654321" />

                {/* Liquid (Green Yerba water) - Masked by Mate Shape */}
                <rect
                    x="0"
                    y={100 - percentage}
                    width="100"
                    height="100"
                    fill="#558b2f"
                    clipPath="url(#mate-shape)"
                    style={{ transition: 'y 1s linear' }}
                />

                {/* Rim Highlight */}
                <path d="M25,30 Q50,35 75,30" fill="none" stroke="#4e342e" strokeWidth="2" />

            </svg>
            <div className="mate-time-text">{time}s</div>
        </div>
    );
};
