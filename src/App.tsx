import { Header } from "./components/Header/Header";
import { Presentacion } from "./components/Presentacion/Presentacion";
import { About } from "./components/About/About";
import { Projects } from "./components/Proyectos/Projects";
import { Services } from "./components/Servicios/Services";
import { Testimonials } from "./components/Testimonials/Testimonials";
import { Contact } from "./components/Contact/Contact";
import { Footer } from "./components/Footer/Footer";
import { ScrollToTopButton } from "./components/ScrollToTopButtom/ScrollToTopButtom";
function App() {
     return (
          <>
               <Header />
               <main>
                    <Presentacion />
                    <About />
                    <Projects />
                    <Services />
                    <Testimonials />
               </main>
               <ScrollToTopButton />
               <Footer />
               <Contact />
          </>
     );
}

export default App;
