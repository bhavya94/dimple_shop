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
            <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <div style={{ color: 'var(--color-accent)', marginBottom: '1rem' }}>
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                        <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                </div>
                <h2 style={{ marginBottom: '1rem' }}>Order Confirmed!</h2>
                <p>Thank you for shopping at Dimple's.</p>
            </div>
        );
    }

    return (
        <div className="checkout-container" style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '2rem', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>
                {step === 'shipping' ? 'Shipping Details' : 'Payment'}
            </h2>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {step === 'shipping' ? (
                    <>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <input required placeholder="First Name" style={inputStyle} />
                            <input required placeholder="Last Name" style={inputStyle} />
                        </div>
                        <input required placeholder="Address" style={inputStyle} />
                        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                            <input required placeholder="City" style={inputStyle} />
                            <input required placeholder="Postal Code" style={inputStyle} />
                        </div>
                    </>
                ) : (
                    <>
                        <div style={{ background: '#f9f9f9', padding: '1rem', borderRadius: '4px', marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span>Total Amount:</span>
                                <strong>CAD ${total.toFixed(2)}</strong>
                            </div>
                        </div>
                        <input required placeholder="Card Number" style={inputStyle} />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <input required placeholder="MM/YY" style={inputStyle} />
                            <input required placeholder="CVC" style={inputStyle} />
                        </div>
                    </>
                )}

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                    style={{ marginTop: '1rem', width: '100%' }}
                >
                    {loading ? 'Processing...' : (step === 'shipping' ? 'Continue to Payment' : `Pay CAD $${total.toFixed(2)}`)}
                </button>
            </form>

            <button onClick={onClose} style={{ marginTop: '1rem', width: '100%', padding: '0.5rem', textDecoration: 'underline' }}>
                Cancel
            </button>
        </div>
    );
}

const inputStyle = {
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    fontFamily: 'var(--font-body)'
};
