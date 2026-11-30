import AnimatedLogo from './AnimatedLogo.jsx';

export default function BrandLogo({
  dark = false,
  size = 40,
  mode = 'shimmer',
  triggerOnView = false,
}) {
  return (
    <span className="brand-lockup">
      <AnimatedLogo
        mode={mode}
        size={size}
        triggerOnView={triggerOnView}
        dark={dark}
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
