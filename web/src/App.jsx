import Header from './components/Header';
import CardGrid from './components/CardGrid';
import Reveal from './components/Reveal';
import ProcessSection from './components/ProcessSection';
import PackagesSection from './components/PackagesSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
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
      <Header />

      <main className="container">
        <section className="hero-section" id="inicio">
          <h1>Trabajo que deja huella</h1>
          <p>Agencia de marketing. Contenido, campañas y crecimiento con actitud.</p>
        </section>

        <Reveal as="section" className="work-section" id="proyectos">
          <h2>Proyectos</h2>
          <CardGrid items={projects} />
        </Reveal>

        <Reveal as="section" className="process-section" id="proceso">
          <h2 className="process-section__title">Cómo trabajamos</h2>
          <ProcessSection />
        </Reveal>
      </main>

      <Reveal as="section" className="packages-section" id="paquetes">
        <h2 className="packages-section__title">Paquetes de servicio</h2>
        <PackagesSection />
      </Reveal>

      <Reveal as="section" className="cta-section" id="contacto">
        <CtaSection />
      </Reveal>

      <Footer />
      <SocialBar />
    </>
  );
}

export default App;
