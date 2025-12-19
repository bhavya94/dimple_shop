import { useState } from 'react';

export default function MockCheckout({ cart, total, onClose, onSuccess }) {
    const [step, setStep] = useState('shipping'); // shipping, payment, success
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            if (step === 'shipping') setStep('payment');
            else {
                setStep('success');
                setTimeout(onSuccess, 3000);
            }
        }, 1500);
    };

    if (step === 'success') {
        return (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', background: '#fff' }}>
                <div style={{ color: 'var(--color-accent)', marginBottom: '1rem' }}>
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                        <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                </div>
                <h2 style={{ marginBottom: '1rem' }}>Order Confirmed!</h2>
                <p>You'll receive an email shortly.</p>
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', height: '100%', minHeight: '80vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}>
            {/* Left: Form */}
            <div style={{ flex: 1.2, padding: '3rem', background: 'white', borderRight: '1px solid #e6e6e6' }}>

                <div style={{ marginBottom: '2rem' }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>Dimple's Shop</span>
                    <div style={{ fontSize: '0.85rem', color: '#737373', marginTop: '1rem' }}>
                        Cart {'>'} <span style={{ color: step === 'shipping' ? '#000' : '#737373', fontWeight: step === 'shipping' ? 600 : 400 }}>Information</span> {'>'} <span style={{ color: step === 'payment' ? '#000' : '#737373', fontWeight: step === 'payment' ? 600 : 400 }}>Payment</span>
                    </div>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <h2 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{step === 'shipping' ? 'Shipping address' : 'Payment'}</h2>

                    {step === 'shipping' ? (
                        <>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <input required placeholder="First name" style={shopifyInput} />
                                <input required placeholder="Last name" style={shopifyInput} />
                            </div>
                            <input required placeholder="Address" style={shopifyInput} />
                            <input required placeholder="Apartment, suite, etc. (optional)" style={shopifyInput} />
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                                <input required placeholder="City" style={shopifyInput} />
                                <select style={shopifyInput}><option>Canada</option></select>
                                <input required placeholder="Postal code" style={shopifyInput} />
                            </div>
                            <input required placeholder="Phone" style={shopifyInput} />
                        </>
                    ) : (
                        <div style={{ background: '#fafafa', border: '1px solid #d9d9d9', borderRadius: '5px', padding: '1rem' }}>
                            <p style={{ margin: 0, fontSize: '0.9rem', color: '#545454' }}>All transactions are secure and encrypted.</p>
                            <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                <input required placeholder="Card number" style={{ ...shopifyInput, background: 'white' }} />
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <input required placeholder="Expiration date (MM / YY)" style={{ ...shopifyInput, background: 'white' }} />
                                    <input required placeholder="Security code" style={{ ...shopifyInput, background: 'white' }} />
                                </div>
                                <input required placeholder="Name on card" style={{ ...shopifyInput, background: 'white' }} />
                            </div>
                        </div>
                    )}

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '2rem' }}>
                        <span onClick={onClose} style={{ color: '#197bbd', cursor: 'pointer', fontSize: '0.9rem' }}>&lt; Return to cart</span>
                        <button
                            type="submit"
                            style={{
                                background: '#000',
                                color: '#fff',
                                padding: '1.2rem 1.7rem',
                                borderRadius: '5px',
                                fontWeight: 500,
                                fontSize: '1rem'
                            }}
                            disabled={loading}
                        >
                            {loading ? 'Processing...' : (step === 'shipping' ? 'Continue to payment' : 'Pay now')}
                        </button>
                    </div>
                </form>

                <div style={{ marginTop: '3rem', borderTop: '1px solid #e6e6e6', paddingTop: '1rem', fontSize: '0.8rem', color: '#737373' }}>
                    All rights reserved Dimple's Shop
                </div>
            </div>

            {/* Right: Summary */}
            <div style={{ flex: 0.8, background: '#fafafa', padding: '3rem', borderLeft: '1px solid #e6e6e6' }}>
                <div style={{ marginBottom: '2rem' }}>
                    {cart.map((item, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                            <div style={{ position: 'relative', marginRight: '1rem' }}>
                                <img src={item.image} style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #e6e6e6' }} />
                                <span style={{ position: 'absolute', top: '-8px', right: '-8px', background: 'rgba(114,114,114,0.9)', color: '#fff', borderRadius: '50%', width: '20px', height: '20px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>1</span>
                            </div>
                            <div style={{ flex: 1 }}>
                                <p style={{ margin: 0, fontWeight: 500, fontSize: '0.9rem' }}>{item.name}</p>
                                <p style={{ margin: 0, fontSize: '0.8rem', color: '#737373' }}>{item.category}</p>
                            </div>
                            <span style={{ fontSize: '0.9rem' }}>${item.price.toFixed(2)}</span>
                        </div>
                    ))}
                </div>

                <div style={{ borderTop: '1px solid #e6e6e6', borderBottom: '1px solid #e6e6e6', padding: '1.5rem 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
                        <span style={{ color: '#737373' }}>Subtotal</span>
                        <span style={{ fontWeight: 500 }}>${total.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#737373' }}>Shipping</span>
                        <span style={{ fontSize: '0.8rem', color: '#737373' }}>Calculated at next step</span>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
                    <span style={{ fontSize: '1.1rem' }}>Total</span>
                    <div>
                        <span style={{ color: '#737373', fontSize: '0.8rem', marginRight: '0.5rem' }}>CAD</span>
                        <span style={{ fontSize: '1.5rem', fontWeight: 600 }}>${total.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

const shopifyInput = {
    width: '100%',
    padding: '12px',
    border: '1px solid #d9d9d9',
    borderRadius: '5px',
    fontSize: '0.9rem',
    transition: 'border-color 0.2s',
    outline: 'none',
    ':focus': { borderColor: '#000' }
};
