export default function BrandLogo({ dark = false, size = 40 }) {
  return (
    <span className="brand-lockup">
      <img
        src="/images/logo-symbol.png"
        alt="NavRoop Lights"
        className="brand__img"
        style={{ height: `${size}px`, width: 'auto' }}
      />
      <span className="brand__text">
        <span className="brand__name" style={dark ? { color: '#ffffff' } : undefined}>
          NavRoop{' '}
        </span>
        <span className="brand__tagline">Lights</span>
      </span>
    </span>
  );
}
