import { services } from "../../data/services";
import { useFadeInOnScroll } from "../../hooks/useFadeInOnScroll";
import "./Services.css";

export const Services = () => {
     const { ref, isVisible } = useFadeInOnScroll<HTMLDivElement>();

     return (
          <section id="services" className="services">
               <div
                    ref={ref}
                    className={`services-container fade-section ${
                         isVisible ? "visible" : ""
                    }`}
               >
                    <h2 className="services-title">
                         Compromiso y Calidad en cada obra
                    </h2>

                    <p className="services-description">
                         Cada proyecto es una oportunidad para demostrar nuestra
                         dedicación y profesionalidad. Mira algunos de nuestros
                         trabajos y comprueba la diferencia.
                    </p>

                    <div className="services-grid">
                         {services.map((s) => (
                              <article className="service-card" key={s.title}>
                                   <h3 className="service-card-title">
                                        {s.title}
                                   </h3>
                                   <p className="service-card-text">{s.data}</p>
                              </article>
                         ))}
                    </div>
               </div>
          </section>
     );
};
