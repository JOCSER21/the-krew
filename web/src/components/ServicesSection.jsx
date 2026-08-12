import './ServicesSection.css';

const stages = [
  {
    number: '01',
    title: 'Consultoría',
    subtitle: 'Diagnosticar antes de construir',
    items: [
      'Análisis del sistema digital actual',
      'Estrategia de posicionamiento de marca',
      'Mapeo de la ruta comercial de tu negocio',
    ],
  },
  {
    number: '02',
    title: 'Construcción',
    subtitle: 'Las plataformas y herramientas que necesitas',
    items: [
      'Sitios web y web-apps',
      'Tiendas online (e-commerce)',
      'Plataformas y diseño a medida',
      'Interfaces pensadas para vender (CRO / UI)',
    ],
  },
  {
    number: '03',
    title: 'Optimización comercial',
    subtitle: 'Lo que mantiene tu negocio creciendo mes a mes',
    items: [
      'Creación de marca y rebranding',
      'Gestión de redes sociales y contenido',
      'Campañas en Google Ads y Meta Ads',
      'Seguimiento automatizado a prospectos',
      'Reportes que muestran qué produjo cada acción',
    ],
  },
];

export default function ServicesSection() {
  return (
    <div className="services">
      {stages.map((stage) => (
        <div className="services__stage" key={stage.number}>
          <span className="services__number">{stage.number}</span>
          <h3 className="services__title">{stage.title}</h3>
          <p className="services__subtitle">{stage.subtitle}</p>
          <ul className="services__list">
            {stage.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
