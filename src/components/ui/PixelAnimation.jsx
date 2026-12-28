import { useEffect, useRef } from 'react';

const rand = (min, max) => Math.random() * (max - min) + min;

class Pixel {
    constructor(x, y, colorIndex, speed, delay, delayHide, step, boundSize) {
        this.x = x;
        this.y = y;
        this.colorIndex = colorIndex;
        this.speed = rand(0.1, 0.9) * speed;
        this.size = 0;
        this.sizeStep = rand(0, 0.5);
        this.minSize = 0.5;
        this.maxSizeAvailable = boundSize || 2;
        this.maxSize = rand(this.minSize, this.maxSizeAvailable);
        this.sizeDirection = 1;
        this.delay = delay;
        this.delayHide = delayHide;
        this.counter = 0;
        this.counterHide = 0;
        this.counterStep = step;
        this.isHidden = false;
        this.isFlicking = false;
    }

    draw(ctx, palette) {
        if (this.size <= 0.05) return;
        const centerOffset = this.maxSizeAvailable * 0.5 - this.size * 0.5;
        ctx.fillStyle = palette[this.colorIndex];
        ctx.fillRect(
            this.x + centerOffset,
            this.y + centerOffset,
            this.size,
            this.size
        );
    }

    show() {
        this.isHidden = false;
        this.counterHide = 0;

        if (this.counter <= this.delay) {
            this.counter += this.counterStep;
            return;
        }

        if (this.size >= this.maxSize) {
            this.isFlicking = true;
        }

        if (this.isFlicking) {
            this.flicking();
        } else {
            this.size += this.sizeStep;
        }
    }

    hide() {
        this.counter = 0;

        if (this.counterHide <= this.delayHide) {
            this.counterHide += this.counterStep;
            if (this.isFlicking) {
                this.flicking();
            }
            return;
        }

        this.isFlicking = false;

        if (this.size <= 0) {
            this.size = 0;
            this.isHidden = true;
            return;
        } else {
            this.size -= 0.05;
        }
    }

    flicking() {
        if (this.size >= this.maxSize) {
            this.sizeDirection = -1;
        } else if (this.size <= this.minSize) {
            this.sizeDirection = 1;
        }

        this.size += this.sizeDirection * this.speed;
    }
}

function buildPalettes(hueStart, hueRange) {
    const colorsLen = 5;
    const darkPalette = Array.from({ length: colorsLen }, (_, index) => {
        const hue = Math.floor(rand(hueStart, hueStart + (index + 1) * (hueRange / colorsLen)));
        const lightness = Math.floor(rand(46, 68));
        const alpha = (0.20 + (index / colorsLen) * 0.24).toFixed(2);
        return `hsla(${hue}, 88%, ${lightness}%, ${alpha})`;
    });

    const lightPalette = Array.from({ length: colorsLen }, (_, index) => {
        const hue = Math.floor(rand(hueStart, hueStart + (index + 1) * (hueRange / colorsLen)));
        const lightness = Math.floor(rand(48, 70));
        const alpha = (0.18 + (index / colorsLen) * 0.20).toFixed(2);
        return `hsla(${hue}, 82%, ${lightness}%, ${alpha})`;
    });

    return { darkPalette, lightPalette };
}

/**
 * PixelAnimation — Faithful full-screen adaptation of 21st.dev (@designali-in/pixel-animation)
 * Tuned for both Dark Mode and Light Mode with automatic theme switching.
 */
export function PixelAnimation({
    pixelGap = 10,
    animationSpeed = 0.25,
    colorHueStart = 195,
    colorHueRange = 55,
    maxPixelSize,
    animationDuration = 360,
    className = '',
} = {}) {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        let isDark = document.documentElement.classList.contains('dark');
        const themeObserver = new MutationObserver(() => {
            isDark = document.documentElement.classList.contains('dark');
            if (isReducedMotion) {
                drawStaticFrame();
            }
        });
        themeObserver.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class'],
        });

        const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        let isReducedMotion = motionQuery.matches;

        const state = {
            pixels: [],
            darkPalette: [],
            lightPalette: [],
            request: null,
            lastTime: 0,
            ticker: 0,
            maxTicker: animationDuration,
            animationDirection: 1,
            width: 0,
            height: 0,
        };

        const getDelay = (x, y) => {
            const dx = x - state.width * 0.5;
            const dy = y - state.height;
            return Math.sqrt(dx * dx + dy * dy);
        };

        const initPixels = () => {
            const { width, height } = state;
            const isMobile = width < 768;
            const gap = isMobile ? Math.max(pixelGap, 11) : pixelGap;
            const step = (width + height) * 0.005;
            const speed = rand(0.008, animationSpeed);
            const maxSize = maxPixelSize ?? Math.max(2, Math.floor(gap * 0.5));

            const { darkPalette, lightPalette } = buildPalettes(colorHueStart, colorHueRange);
            state.darkPalette = darkPalette;
            state.lightPalette = lightPalette;
            state.pixels = [];

            for (let x = 0; x < width; x += gap) {
                for (let y = 0; y < height; y += gap) {
                    if (x + maxSize > width || y + maxSize > height) continue;

                    const colorIndex = Math.floor(Math.random() * darkPalette.length);
                    const delay = getDelay(x, y);
                    const delayHide = getDelay(x, y);

                    state.pixels.push(
                        new Pixel(x, y, colorIndex, speed, delay, delayHide, step, maxSize)
                    );
                }
            }
        };

        const drawStaticFrame = () => {
            const palette = isDark ? state.darkPalette : state.lightPalette;
            ctx.clearRect(0, 0, state.width, state.height);
            for (let i = 0; i < state.pixels.length; i++) {
                const pixel = state.pixels[i];
                pixel.size = pixel.maxSize * 0.8;
                pixel.draw(ctx, palette);
            }
        };

        const animate = () => {
            const interval = 1000 / 60;
            state.request = requestAnimationFrame(animate);

            const now = performance.now();
            const diff = now - (state.lastTime || 0);
            if (diff < interval) return;

            state.lastTime = now - (diff % interval);

            ctx.clearRect(0, 0, state.width, state.height);

            if (state.ticker >= state.maxTicker) {
                state.animationDirection = -1;
            } else if (state.ticker <= 0) {
                state.animationDirection = 1;
            }

            const palette = isDark ? state.darkPalette : state.lightPalette;
            let allHidden = true;

            for (let i = 0; i < state.pixels.length; i++) {
                const pixel = state.pixels[i];
                if (state.animationDirection > 0) {
                    pixel.show();
                } else {
                    pixel.hide();
                    allHidden = allHidden && pixel.isHidden;
                }
                pixel.draw(ctx, palette);
            }

            state.ticker += state.animationDirection;

            if (state.animationDirection < 0 && allHidden) {
                state.ticker = 0;
            }
        };

        const stopLoop = () => {
            if (state.request) {
                cancelAnimationFrame(state.request);
                state.request = null;
            }
        };

        const startLoop = () => {
            if (isReducedMotion) {
                drawStaticFrame();
                return;
            }
            if (!state.request && !document.hidden) {
                state.lastTime = performance.now();
                state.request = requestAnimationFrame(animate);
            }
        };

        let resizeTimer = null;
        const resize = () => {
            stopLoop();

            const rect = container.getBoundingClientRect();
            state.width = Math.floor(rect.width);
            state.height = Math.floor(rect.height);

            canvas.width = state.width;
            canvas.height = state.height;
            canvas.style.width = `${state.width}px`;
            canvas.style.height = `${state.height}px`;

            initPixels();
            state.ticker = 0;
            state.animationDirection = 1;

            startLoop();
        };

        const debouncedResize = () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(resize, 120);
        };

        const handleMotionChange = (e) => {
            isReducedMotion = e.matches;
            stopLoop();
            startLoop();
        };

        const handleVisibilityChange = () => {
            if (document.hidden) {
                stopLoop();
            } else {
                startLoop();
            }
        };

        resize();

        const resizeObserver = new ResizeObserver(debouncedResize);
        resizeObserver.observe(container);
        motionQuery.addEventListener('change', handleMotionChange);
        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            stopLoop();
            clearTimeout(resizeTimer);
            resizeObserver.disconnect();
            themeObserver.disconnect();
            motionQuery.removeEventListener('change', handleMotionChange);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [pixelGap, animationSpeed, colorHueStart, colorHueRange, maxPixelSize, animationDuration]);

    return (
        <div
            ref={containerRef}
            className={`fixed inset-0 pointer-events-none z-0 overflow-hidden select-none transition-colors duration-300 bg-[#F4F6FA] dark:bg-[#111319] ${className}`}
            aria-hidden="true"
        >
            <canvas ref={canvasRef} className="w-full h-full block" />
            {/* Soft readability mask in light mode so pixels stay calm behind text */}
            <div
                className="absolute inset-0 opacity-100 dark:opacity-0 transition-opacity duration-300"
                style={{
                    background:
                        'radial-gradient(ellipse 68% 60% at 45% 48%, rgba(244, 246, 250, 0.74) 0%, rgba(244, 246, 250, 0.28) 58%, transparent 100%)',
                }}
            />
            {/* Soft readability mask in dark mode so pixels stay calm behind text */}
            <div
                className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-300"
                style={{
                    background:
                        'radial-gradient(ellipse 68% 60% at 45% 48%, rgba(17, 19, 25, 0.72) 0%, rgba(17, 19, 25, 0.28) 58%, transparent 100%)',
                }}
            />
        </div>
    );
}

export default PixelAnimation;
