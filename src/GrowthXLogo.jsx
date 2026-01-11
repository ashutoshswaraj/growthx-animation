import { useState, useEffect } from 'react';
import './GrowthXLogo.css';

const GrowthXLogo = () => {
    const [animationKey, setAnimationKey] = useState(0);

    const handleReplay = () => {
        setAnimationKey(prev => prev + 1);
    };

    return (
        <>
            <div className="container" key={animationKey}>
                {/* Full Star */}
                <div className="image_full_star">
                    <svg width="100" height="100" viewBox="0 0 100 100">
                        <defs>
                            <mask id="cornerMask">
                                <rect width="100" height="100" fill="white" />
                                <circle cx="0" cy="0" r="50" fill="black" />
                                <circle cx="100" cy="0" r="50" fill="black" />
                                <circle cx="0" cy="100" r="50" fill="black" />
                                <circle cx="100" cy="100" r="50" fill="black" />
                            </mask>
                        </defs>
                        <rect width="100" height="100" fill="white" mask="url(#cornerMask)" />
                    </svg>
                </div>

                {/* Half Star (Wing) */}
                <div className="image_half_star">
                    <svg width="200" height="100" viewBox="0 100 200 100">
                        <defs>
                            <mask id="cornerHalfMask">
                                <rect x="0" y="100" width="200" height="100" fill="white" />
                                <circle cx="0" cy="0" r="99" fill="black" />
                                <circle cx="200" cy="0" r="99" fill="black" />
                                <circle cx="0" cy="200" r="99" fill="black" />
                                <circle cx="200" cy="200" r="99" fill="black" />
                            </mask>
                        </defs>

                        {/* Outline - exact half-star shape with concave arcs */}
                        <path
                            className="wing-outline"
                            d="M 0,100 L 200,100 A 99,99 0 0,0 100,200 A 99,99 0 0,0 0,100 Z"
                            fill="none"
                            stroke="white"
                            strokeWidth="2"
                        />

                        {/* Fill - wipes left to right */}
                        <rect
                            className="wing-fill"
                            x="0"
                            y="100"
                            width="200"
                            height="100"
                            fill="white"
                            mask="url(#cornerHalfMask)"
                        />
                    </svg>
                </div>

                {/* ELEVATE Text */}
                <div className="logo-text">ELEVATE</div>
            </div>

            {/* Replay Button */}
            <button className="replay-button" onClick={handleReplay}>
                Replay Animation
            </button>
        </>
    );
};

export default GrowthXLogo;
