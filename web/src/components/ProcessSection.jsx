import './ProcessSection.css';

const steps = [
  {
    number: '01',
    title: 'Diagnóstico',
    description:
      'Analizamos tu marca, tu audiencia y tu competencia para entender dónde estás parado.',
  },
  {
    number: '02',
    title: 'Estrategia',
    description:
      'Diseñamos un plan de contenido y campañas alineado a tus objetivos comerciales.',
  },
  {
    number: '03',
    title: 'Ejecución',
    description:
      'Producimos, publicamos y gestionamos tus redes con consistencia mensual.',
  },
  {
    number: '04',
    title: 'Medición',
    description:
      'Reportamos resultados cada mes y ajustamos la estrategia según los datos.',
  },
];

export default function ProcessSection() {
  return (
    <div className="process">
      {steps.map((step) => (
        <div className="process__step" key={step.number}>
          <span className="process__number">{step.number}</span>
          <h3 className="process__title">{step.title}</h3>
          <p className="process__description">{step.description}</p>
        </div>
      ))}
    </div>
  );
}
