import footerImg from "../../assets/footer.webp";
import "./Footer.css";
export const Footer = () => {
     return (
          <section id="footer" className="footer-image">
               <img
                    src={footerImg}
                    alt="footer"
                    loading="lazy"
                    decoding="async"
               />
          </section>
     );
};
