import { testimonials } from "../../data/testimonials";
import { useFadeInOnScroll } from "../../hooks/useFadeInOnScroll";
import "./Testimonials.css";

export const Testimonials = () => {
     const { ref, isVisible } = useFadeInOnScroll<HTMLDivElement>();

     return (
          <section id="testimonials" className="testimonials">
               <h1 className="testimonials-title">Testimonios clientes</h1>

               <div
                    ref={ref}
                    className={`testimonials-grid fade-section ${
                         isVisible ? "visible" : ""
                    }`}
               >
                    {testimonials.map((t) => (
                         <article
                              className="testimonial-card"
                              key={t.testimonial}
                         >
                              <span className="quote quote-top">“</span>

                              <p className="testimonial-text">
                                   {t.testimonial}
                              </p>
                              <p className="testimonial-client">{t.client}</p>

                              <span className="quote quote-bottom">”</span>
                         </article>
                    ))}
               </div>
          </section>
     );
};
