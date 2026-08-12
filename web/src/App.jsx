import Header from './components/Header';
import CardGrid from './components/CardGrid';
import Reveal from './components/Reveal';
import ProcessSection from './components/ProcessSection';
import ServicesSection from './components/ServicesSection';
import PackagesSection from './components/PackagesSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import SocialBar from './components/SocialBar';
import './App.css';

const projects = [
  {
    id: 'hosteria-nantu',
    tag: 'Branding',
    title: 'Hostería Nantu',
    description: 'Cambio de marca completo, de la identidad visual a la gestión de sus redes sociales.',
  },
  {
    id: 'super-centro-oferton',
    tag: 'E-commerce',
    title: 'Súper Centro Ofertón',
    description: 'Tienda online para vender sus productos, más la gestión de sus redes sociales.',
  },
];

function App() {
  return (
    <>
      <Header />

      <main className="container">
        <section className="hero-section" id="inicio">
          <h1>Te explicamos el marketing en tu idioma</h1>
          <p>Y te mostramos los resultados. Que entiendas lo que pagas y veas lo que produce.</p>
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

      <Reveal as="section" className="services-section" id="servicios">
        <h2 className="services-section__title">Servicios</h2>
        <ServicesSection />
      </Reveal>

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
