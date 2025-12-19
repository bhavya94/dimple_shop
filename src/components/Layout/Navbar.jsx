import { useState, useEffect } from 'react';
import Logo from './Logo';

export default function Navbar({ cartCount = 0, onOpenCart }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navStyles = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        padding: scrolled ? '1rem 2rem' : '2rem 2rem',
        background: scrolled ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.05)' : 'none',
        transition: 'all 0.3s ease',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    };

    const linkStyles = {
        fontFamily: 'var(--font-body)',
        fontSize: '0.9rem',
        fontWeight: 500,
        color: 'var(--color-primary)',
        marginLeft: '2rem',
        cursor: 'pointer'
    };

    return (
        <nav style={navStyles}>
            <div className="logo-container">
                <Logo />
            </div>

            <div className="nav-links" style={{ display: 'flex', alignItems: 'center' }}>
                <a href="#" style={linkStyles}>Shop</a>
                <a href="#" style={linkStyles}>Our Story</a>
                <a href="#" style={linkStyles}>Journal</a>

                <div style={{ marginLeft: '3rem', display: 'flex', gap: '1.5rem' }}>
                    <button aria-label="Search">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                    </button>
                    <button aria-label="Cart" onClick={onOpenCart} style={{ position: 'relative' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <path d="M16 10a4 4 0 0 1-8 0"></path>
                        </svg>
                        <span style={{
                            position: 'absolute',
                            top: '-8px',
                            right: '-8px',
                            background: 'var(--color-accent)',
                            color: 'white',
                            fontSize: '0.7rem',
                            width: '16px',
                            height: '16px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>{cartCount}</span>
                    </button>
                </div>
            </div>
        </nav>
    );
}
