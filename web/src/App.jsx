import mascotCream from './assets/brand/mascot-cream.png';
import CardGrid from './components/CardGrid';
import PackagesSection from './components/PackagesSection';
import SocialBar from './components/SocialBar';
import './App.css';

const projects = [
  {
    id: 'branding',
    tag: 'Branding',
    title: 'Próximamente',
    description: 'Los primeros casos de The Krew están en construcción.',
  },
  {
    id: 'social-media',
    tag: 'Social Media',
    title: 'Próximamente',
    description: 'Los primeros casos de The Krew están en construcción.',
  },
  {
    id: 'diseno-web',
    tag: 'Diseño Web',
    title: 'Próximamente',
    description: 'Los primeros casos de The Krew están en construcción.',
  },
];

function App() {
  return (
    <>
      <header className="site-header">
        <div className="brand-lockup">
          <img src={mascotCream} className="brand-lockup__mascot" alt="" />
          <span className="brand-lockup__wordmark" role="img" aria-label="THE KREW" />
        </div>
      </header>

      <main className="container">
        <section className="hero-section">
          <h1>Trabajo que deja huella</h1>
          <p>Agencia de marketing. Contenido, campañas y crecimiento con actitud.</p>
        </section>

        <section className="work-section">
          <h2>Proyectos</h2>
          <CardGrid items={projects} />
        </section>
      </main>

      <section className="packages-section">
        <h2 className="packages-section__title">Paquetes de servicio</h2>
        <PackagesSection />
      </section>

      <SocialBar />
    </>
  );
}

export default App;
