import { useFadeInOnScroll } from "../../hooks/useFadeInOnScroll";
import "./Contact.css";

export const Contact = () => {
     const { ref, isVisible } = useFadeInOnScroll<HTMLDivElement>();

     return (
          <section id="contact" className="contact">
               <div
                    ref={ref}
                    className={`container fade-section ${
                         isVisible ? "visible" : ""
                    }`}
               >
                    <div className="contact__line"></div>

                    <h2 className="contact__title">
                         ¿Tienes un proyecto en mente?
                    </h2>

                    <p className="contact__description">
                         Solicita tu presupuesto sin compromiso. Estaremos
                         encantados de asesorarte y ayudarte a encontrar la
                         mejor solución para tu reforma o construcción.
                    </p>

                    <a href="tel:638016672" className="contact__cta">
                         📞 Llamar ahora
                    </a>

                    <div className="contact__info">
                         <div className="contact__item">
                              <span>Teléfono</span>
                              <p>638 016 672</p>
                         </div>

                         <div className="contact__item">
                              <span>Email</span>
                              <p>dariorojaspaquio@gmail.com</p>
                         </div>
                    </div>
               </div>
          </section>
     );
};
