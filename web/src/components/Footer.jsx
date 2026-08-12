import BrandMark from './BrandMark';
import { navLinks } from '../data/navLinks';
import './Footer.css';

const contactLinks = [
  { label: 'WhatsApp', href: 'https://wa.me/+593992756322' },
  { label: 'Instagram', href: 'https://www.instagram.com/the.krew.agcy/' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61591612276570' },
  { label: 'thekrewmkt.com', href: 'https://thekrewmkt.com' },
  { label: 'contacto@thekrewmkt.com', href: 'mailto:contacto@thekrewmkt.com' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <BrandMark />

        <nav className="footer-nav" aria-label="Navegación de pie de página">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <ul className="footer-contact">
          {contactLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="site-footer__copyright">© 2026 The Krew. Todos los derechos reservados.</p>
    </footer>
  );
}
