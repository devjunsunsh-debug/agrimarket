import { Link } from 'react-router-dom';

export function MarcaLogo() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
      <rect width="34" height="34" rx="9" fill="#2E7D32" />
      <path d="M17 26c0-7 3-11 9-13-1 6-4 10-9 13Z" fill="#81C784" />
      <path d="M17 26c0-6-3-10-9-11 1 6 4 9 9 11Z" fill="#E8F5E9" />
      <rect x="16" y="14" width="2" height="13" rx="1" fill="#E8F5E9" />
      <circle cx="17" cy="10" r="3" fill="#F4A62A" />
    </svg>
  );
}

export function Logo({ a = '/' }: { a?: string }) {
  return <Link className="logo" to={a}><MarcaLogo />AgriMarket</Link>;
}
