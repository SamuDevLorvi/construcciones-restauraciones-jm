import { useFadeInOnScroll } from "../../hooks/useFadeInOnScroll";
import "./Presentacion.css";
export const Presentacion = () => {
     const { ref, isVisible } = useFadeInOnScroll<HTMLDivElement>();
     return (
          <section id="presentacion" className="presentacion">
               <div
                    ref={ref}
                    className={`container fade-section ${
                         isVisible ? "visible" : ""
                    }`}
               >
                    <div className="presentacion__line"></div>

                    <h2 className="presentacion__title">
                         Construcciones y Restauraciones J.M
                    </h2>

                    <p className="presentacion__subtitle">
                         Damos vida a tus proyectos de reforma y construcción
                         con acabados de primera calidad.
                    </p>

                    <p className="presentacion__description">
                         Desde pequeños arreglos hasta obras completas,
                         ofrecemos soluciones a medida, materiales de calidad y
                         un servicio profesional adaptado a cada cliente.
                    </p>

                    <a href="tel:638016672" className="presentacion__cta">
                         Solicita tu presupuesto
                    </a>
               </div>
          </section>
     );
};
