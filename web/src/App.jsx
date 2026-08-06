import logo from './assets/brand/Karma.png';
import kaiju1 from './assets/brand/Karma_Kaiju_1.png';
import kaiju2 from './assets/brand/Karma_Kaiju_2.png';
import CardGrid from './components/CardGrid';
import PackagesSection from './components/PackagesSection';
import SocialBar from './components/SocialBar';
import './App.css';

const projects = [
  {
    image: kaiju1,
    tag: 'Branding',
    title: 'Identidad Kaiju',
    description: 'Sistema visual punk para una marca que rompe reglas.',
  },
  {
    image: kaiju2,
    tag: 'Social Media',
    title: 'Campaña Lanzamiento',
    description: 'Contenido para redes que generó +2M de impresiones.',
  },
  {
    image: logo,
    tag: 'Diseño Web',
    title: 'Sitio KARMA',
    description: 'Experiencia digital oscura y directa, sin relleno.',
  },
];

function App() {
  return (
    <>
      <header className="site-header">
        <img src={logo} className="site-header__logo" alt="KARMA" />
      </header>

      <main className="container">
        <section className="hero-section">
          <h1>Trabajo que deja huella</h1>
          <p>Agencia creativa. Branding, contenido y campañas con actitud.</p>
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
