export default function Logo({ dark = false }) {
    const color = dark ? 'var(--color-cream)' : 'var(--color-primary)';

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 2C8.26801 2 2 8.26801 2 16C2 23.732 8.26801 30 16 30C23.732 30 30 23.732 30 16" stroke={color} strokeWidth="2" strokeLinecap="round" />
                <path d="M16 22C19.3137 22 22 19.3137 22 16C22 12.6863 19.3137 10 16 10C12.6863 10 10 12.6863 10 16C10 19.3137 12.6863 22 16 22Z" fill={color} />
                <path d="M22 6L26 10" stroke={color} strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 600,
                fontSize: '1.25rem',
                letterSpacing: '-0.03em',
                color: color
            }}>
                Dimple's
            </span>
        </div>
    );
}
