import './CtaSection.css';

export default function CtaSection() {
  return (
    <div className="cta">
      <h2 className="cta__title">¿Listo para hacer crecer tu marca?</h2>
      <p className="cta__subtitle">
        Escríbenos y armamos juntos el plan que tu negocio necesita.
      </p>
      <div className="cta__actions">
        <a
          className="cta__button cta__button--whatsapp"
          href="https://wa.me/+593992756322"
          target="_blank"
          rel="noopener noreferrer"
        >
          Escríbenos por WhatsApp
        </a>
        <a className="cta__button cta__button--email" href="mailto:contacto@thekrewmkt.com">
          Escríbenos por email
        </a>
      </div>
    </div>
  );
}
