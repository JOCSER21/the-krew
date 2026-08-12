import { useState } from 'react';
import { packages } from '../data/packages';
import './PackagesSection.css';

export default function PackagesSection() {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="packages">
      <div className="packages__head packages__row">
        <span>Paquete</span>
        <span>Promesa</span>
        <span>Precio</span>
      </div>

      {packages.map((pkg) => {
        const isOpen = openId === pkg.id;
        return (
          <div className="packages__item" key={pkg.id}>
            <div className={`packages__badge packages__badge--${pkg.badgeColor}`}>
              <span className="packages__badge-mark" role="img" aria-label="" />
              <p className="packages__badge-label">
                {pkg.featured ? 'Paquete recomendado' : `Paquete · ${pkg.tier}`}
              </p>
              <h3 className="packages__badge-title">{pkg.name}</h3>
              <p className="packages__badge-sub">
                {pkg.featured ? 'El que el diagnóstico sugiere en la mayoría de casos.' : pkg.promise}
              </p>
            </div>

            <button
              type="button"
              className="packages__row packages__trigger"
              onClick={() => setOpenId(isOpen ? null : pkg.id)}
              aria-expanded={isOpen}
            >
              <span className="packages__name">
                {pkg.name}
                <em>{pkg.tier}</em>
              </span>
              <span className="packages__promise">{pkg.promise}</span>
              <span className="packages__price">
                {pkg.price} <em>{pkg.priceUnit}</em>
              </span>
            </button>

            <div
              className={`packages__details${isOpen ? ' packages__details--open' : ''}`}
              aria-hidden={!isOpen}
            >
              <ul>
                {pkg.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
