import miImagen from "../../assets/about.webp";
import { useFadeInOnScroll } from "../../hooks/useFadeInOnScroll";
import "./About.css";
export const About = () => {
     const { ref, isVisible } = useFadeInOnScroll<HTMLDivElement>();

     return (
          <section id="about" className="about">
               <div
                    ref={ref}
                    className={`container about__container fade-section ${
                         isVisible ? "visible" : ""
                    }`}
               >
                    <div className="about__text">
                         <div className="about__line"></div>

                         <h2 className="about__title">
                              Construcciones y Restauraciones J.M
                         </h2>

                         <h3 className="about__subtitle">
                              Damos vida a tus proyectos de reforma y
                              construcción con acabados de primera calidad.
                         </h3>

                         <p>
                              En Construcciones y Restauraciones J.M llevamos
                              años ofreciendo soluciones de confianza en el
                              sector de la construcción y la reforma.
                         </p>

                         <p>
                              Nuestro compromiso es claro: trabajar con
                              profesionalidad, materiales de calidad y atención
                              personalizada en cada proyecto.
                         </p>

                         <p>
                              Nos especializamos en revestimientos, pladur,
                              alisado y pintura de paredes,
                              impermeabilizaciones, colocación de suelos,
                              puertas y ventanas, así como en restauraciones y
                              trabajos de albañilería en general.
                         </p>

                         <a href="tel:638016672" className="about__cta">
                              Solicita tu presupuesto
                         </a>
                    </div>

                    <div className="about__image">
                         <img
                              src={miImagen}
                              alt="Construcciones y Restauraciones JM"
                              loading="lazy"
                              decoding="async"
                         ></img>
                    </div>
               </div>
          </section>
     );
};
