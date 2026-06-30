import { useState } from "react";
import headerImg from "../../assets/header.webp";
import logo from "../../assets/logo.png";
import { useFadeInOnScroll } from "../../hooks/useFadeInOnScroll";
import "./Header.css";

export const Header = () => {
     const [isOpen, setIsOpen] = useState(false);
     const { ref, isVisible } = useFadeInOnScroll<HTMLDivElement>();

     const scrollToSection = (id: string) => {
          const section = document.getElementById(id);

          if (section) {
               section.scrollIntoView({ behavior: "smooth" });
          }

          setIsOpen(false);
          window.history.replaceState(null, "", window.location.pathname);
     };

     return (
          <header
               id="inicio"
               className="header"
               style={{ backgroundImage: `url(${headerImg})` }}
          >
               <div
                    ref={ref}
                    className={`header__overlay fade-section ${
                         isVisible ? "visible" : ""
                    }`}
               >
                    <div className="header__top">
                         <img
                              src={logo}
                              alt="Construcciones y Restauraciones J.M"
                              className="header__logo"
                         />

                         <button
                              className="header__menu"
                              onClick={() => setIsOpen(!isOpen)}
                              aria-label="Abrir menú"
                         >
                              <span></span>
                              <span></span>
                              <span></span>
                         </button>

                         <nav
                              className={`header__nav ${
                                   isOpen ? "active" : ""
                              }`}
                         >
                              <button onClick={() => scrollToSection("about")}>
                                   Sobre nosotros
                              </button>
                              <button
                                   onClick={() => scrollToSection("projects")}
                              >
                                   Proyectos
                              </button>
                              <button
                                   onClick={() => scrollToSection("services")}
                              >
                                   Servicios
                              </button>
                              <button
                                   onClick={() =>
                                        scrollToSection("testimonials")
                                   }
                              >
                                   Testimonios
                              </button>
                              <button
                                   onClick={() => scrollToSection("contact")}
                              >
                                   Contacto
                              </button>
                         </nav>
                    </div>

                    <div className="header__content">
                         <h1>
                              Tu aliado en reformas,
                              <br />
                              rehabilitación
                              <br />y obra nueva.
                         </h1>
                    </div>
               </div>
          </header>
     );
};
