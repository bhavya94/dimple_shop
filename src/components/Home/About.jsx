export default function About() {
    return (
        <section id="about" style={{ padding: '8rem 0', background: '#F5F5F0' }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '4rem',
                    alignItems: 'center'
                }}>
                    <div>
                        <h2 style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '3rem',
                            marginBottom: '2rem',
                            lineHeight: 1.1
                        }}>
                            Rooted in Nature,<br />
                            Crafted for You.
                        </h2>
                        <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', opacity: 0.8 }}>
                            Dimple hails from a family where home-made and natural ingredients were always a norm rather than artificial products. From an early age, she had an interest in experimenting with home-made spices, essential oils, soaps, and toothpaste.
                        </p>
                        <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', opacity: 0.8 }}>
                            Her interest only grew when she moved to Canada later in life and realized that the organic and natural products, which are supposed to be accessible to all, are often considered "luxury" items for the few. This realization shocked her.
                        </p>
                        <p style={{ fontSize: '1.1rem', marginBottom: '2rem', opacity: 0.8 }}>
                            <strong>Dimple's Shop</strong> serves as a mission to make natural products accessible to the mass market at an affordable price. Dimple believes the world is now more aware—in the age of AI and the internet—and people genuinely want to be healthier. This shop serves that very purpose.
                        </p>
                        <img
                            src="https://images.unsplash.com/signature-1535049303-3453x?auto=format&fit=crop&q=80&w=200"
                            alt="Signature"
                            style={{ height: '40px', opacity: 0.6 }}
                        />
                    </div>

                    <div style={{ position: 'relative' }}>
                        <img
                            src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?auto=format&fit=crop&q=80&w=1000"
                            alt="Making soap"
                            style={{ borderRadius: '4px', width: '100%', height: '600px', objectFit: 'cover' }}
                        />
                        <div style={{
                            position: 'absolute',
                            bottom: '-30px',
                            left: '-30px',
                            background: 'white',
                            padding: '2rem',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
                        }}>
                            <span style={{ display: 'block', fontSize: '3rem', fontFamily: 'var(--font-heading)', color: 'var(--color-accent)' }}>100%</span>
                            <span style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem' }}>Organic Ingredients</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
