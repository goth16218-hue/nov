import type { User } from 'firebase/auth';
import Navbar from '../../components/Navbar/Navbar';
import Hero from '../../components/Hero/Hero';
import Cars from '../../components/Cars/Cars';
import About from '../../components/About/About';
import Contact from '../../components/Contact/Contact';
import Footer from '../../components/Footer/Footer';
import './Home.css';

interface HomeProps {
  onLoginClick: () => void;
  user?: User | null;
}

export default function Home({ onLoginClick, user }: HomeProps) {
  return (
    <div className="home-page">
      <Navbar onLoginClick={onLoginClick} user={user} />
      <Hero />
      <Cars />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
