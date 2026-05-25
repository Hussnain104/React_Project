
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Hero from './pages/Hero';
import About from './pages/About';
import Contact from './pages/Contact';
import Blogs from './pages/Blogs';
import Header from './Components/Header';
import Footer from './Components/Footer';

function App() {
  return (
    <>
    <Header />
    <Hero />
    <About />
    <Contact />
    <Blogs />
    <Footer />
    </>
  );
}

export default App;
