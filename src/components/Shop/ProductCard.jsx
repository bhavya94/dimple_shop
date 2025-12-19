export default function ProductCard({ product }) {
    return (
        <div className="product-card" style={{ cursor: 'pointer', group: 'product-group' }}>
            <div style={{
                position: 'relative',
                marginBottom: '1rem',
                overflow: 'hidden',
                borderRadius: '4px',
                backgroundColor: '#f0f0f0',
                aspectRatio: '1/1.2'
            }}>
                <img
                    src={product.image}
                    alt={product.name}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease'
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                />
                <button style={{
                    position: 'absolute',
                    bottom: '1rem',
                    right: '1rem',
                    background: 'white',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    opacity: 0,
                    transition: 'all 0.3s ease',
                    transform: 'translateY(10px)'
                }}
                    className="add-to-cart-btn"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h3 style={{
                        fontSize: '1.1rem',
                        fontWeight: 500,
                        marginBottom: '0.25rem',
                        fontFamily: 'var(--font-heading)'
                    }}>
                        {product.name}
                    </h3>
                    <span style={{
                        fontSize: '0.85rem',
                        color: 'var(--color-text-light)',
                        textTransform: 'capitalize'
                    }}>
                        {product.category}
                    </span>
                </div>
                <span style={{ fontWeight: 600 }}>${product.price.toFixed(2)}</span>
            </div>
            <style>{`
        .product-card:hover .add-to-cart-btn {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
        </div>
    );
}
