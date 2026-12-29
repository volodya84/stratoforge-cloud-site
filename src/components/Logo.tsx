export default function Logo() {
  return (
    <span className="brand">
      <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 3.2 6.2 27.2H16L16 3.2Z" fill="currentColor" />
        <path d="M16 3.2 25.8 27.2H16L16 3.2Z" fill="#E39A4A" />
        <path d="M16 12 11.1 25.6h9.8L16 12Z" fill="#07141C" />
      </svg>
      <span className="brand-word">
        <span className="brand-name">
          Strato<span className="brand-forge">Forge</span>
        </span>
        <span className="brand-practice">Cloud</span>
      </span>
    </span>
  )
}
