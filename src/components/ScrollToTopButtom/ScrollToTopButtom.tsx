import { useEffect, useState } from "react";
import "./ScrollToTopButton.css";

export const ScrollToTopButton = () => {
     const [visible, setVisible] = useState(false);

     useEffect(() => {
          const handleScroll = () => {
               setVisible(window.scrollY > 300);
          };

          window.addEventListener("scroll", handleScroll);

          return () => {
               window.removeEventListener("scroll", handleScroll);
          };
     }, []);

     const scrollToTop = () => {
          window.scrollTo({
               top: 0,
               behavior: "smooth",
          });
     };

     if (!visible) return null;

     return (
          <button
               className="scroll-to-top"
               onClick={scrollToTop}
               aria-label="Volver arriba"
          >
               ↑
          </button>
     );
};
