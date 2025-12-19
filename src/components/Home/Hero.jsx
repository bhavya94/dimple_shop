import { useRef, useEffect } from 'react';

export default function Hero() {
    const containerRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (containerRef.current) {
                const scrolled = window.scrollY;
                containerRef.current.style.transform = `translateY(${scrolled * 0.4}px)`;
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section style={{
            position: 'relative',
            height: '90vh',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        }}>
            {/* Background Image Parallax Container */}
            <div
                ref={containerRef}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '120%', // Taller for parallax
                    zIndex: -1,
                }}
            >
                <img
                    src="https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=2680&auto=format&fit=crop"
                    alt="Organic Lifestyle"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'brightness(0.7)'
                    }}
                />
            </div>

            <div className="container" style={{ textAlign: 'center', color: '#fff', position: 'relative' }}>
                <h1 style={{
                    fontSize: '5rem',
                    fontWeight: 300,
                    marginBottom: '1.5rem',
                    fontFamily: 'var(--font-heading)',
                    textShadow: '0 4px 20px rgba(0,0,0,0.1)'
                }}>
                    Pure. Organic. Brilliant.
                </h1>
                <p style={{
                    fontSize: '1.25rem',
                    maxWidth: '600px',
                    margin: '0 auto 2.5rem',
                    opacity: 0.9,
                    fontFamily: 'var(--font-body)'
                }}>
                    Hand-crafted soaps, cold-pressed oils, and fair-trade coffee.
                    Elevate your daily rituals with nature's finest ingredients.
                </p>
                <button className="btn btn-primary" style={{
                    backgroundColor: '#fff',
                    color: '#000',
                    padding: '16px 48px',
                    fontSize: '1.1rem'
                }}>
                    Shop Collection
                </button>
            </div>
        </section>
    );
}
