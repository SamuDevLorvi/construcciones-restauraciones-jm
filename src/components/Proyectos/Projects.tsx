import { useEffect, useState } from "react";
import { projects } from "../../data/projects";
import { useFadeInOnScroll } from "../../hooks/useFadeInOnScroll";
import "./Projects.css";

export const Projects = () => {
     const { ref, isVisible } = useFadeInOnScroll<HTMLDivElement>();

     const [currentIndex, setCurrentIndex] = useState(0);
     const [projectsPerPage, setProjectsPerPage] = useState(3);
     const [selectedProjectId, setSelectedProjectId] = useState<number | null>(
          null,
     );
     const [selectedImage, setSelectedImage] = useState<string | null>(null);

     useEffect(() => {
          const updateProjectsPerPage = () => {
               if (window.innerWidth <= 600) {
                    setProjectsPerPage(1);
               } else if (window.innerWidth <= 900) {
                    setProjectsPerPage(2);
               } else {
                    setProjectsPerPage(3);
               }
          };

          updateProjectsPerPage();
          window.addEventListener("resize", updateProjectsPerPage);

          return () => {
               window.removeEventListener("resize", updateProjectsPerPage);
          };
     }, []);

     useEffect(() => {
          if (selectedProjectId !== null || selectedImage !== null) {
               document.body.style.overflow = "hidden";
          } else {
               document.body.style.overflow = "";
          }

          return () => {
               document.body.style.overflow = "";
          };
     }, [selectedProjectId, selectedImage]);

     const visibleProjects = projects.slice(
          currentIndex,
          currentIndex + projectsPerPage,
     );

     const selectedProject = projects.find(
          (project) => project.id === selectedProjectId,
     );

     const handleNext = () => {
          setSelectedImage(null);

          if (currentIndex + projectsPerPage < projects.length) {
               setCurrentIndex(currentIndex + projectsPerPage);
          } else {
               setCurrentIndex(0);
          }
     };

     const handlePrev = () => {
          setSelectedImage(null);

          if (currentIndex === 0) {
               const lastPageIndex =
                    Math.floor((projects.length - 1) / projectsPerPage) *
                    projectsPerPage;

               setCurrentIndex(lastPageIndex);
          } else {
               setCurrentIndex(currentIndex - projectsPerPage);
          }
     };

     const openModal = (projectId: number) => {
          setSelectedProjectId(projectId);
     };

     const closeModal = () => {
          setSelectedProjectId(null);
          setSelectedImage(null);
     };

     const openLightbox = (image: string) => {
          setSelectedImage(image);
     };

     const closeLightbox = () => {
          setSelectedImage(null);
     };

     return (
          <section id="projects" className="projects">
               <div
                    ref={ref}
                    className={`projects__container fade-section ${
                         isVisible ? "visible" : ""
                    }`}
               >
                    <h2 className="projects__title">
                         Algunos
                         <br />
                         proyectos
                    </h2>

                    <div className="projects__slider">
                         <button
                              className="projects__arrow"
                              onClick={handlePrev}
                              aria-label="Trabajo anterior"
                         >
                              ‹
                         </button>

                         <div className="projects__grid">
                              {visibleProjects.map((project) => (
                                   <article
                                        className="project-card"
                                        key={project.id}
                                   >
                                        <img
                                             className="project-card__image"
                                             src={project.cover}
                                             alt={project.title}
                                             loading="lazy"
                                        />

                                        <div className="project-card__content">
                                             <p className="project-card__name">
                                                  {project.title}
                                             </p>

                                             <p className="project-card__description">
                                                  {project.description}
                                             </p>

                                             <button
                                                  className="project-card__button"
                                                  onClick={() =>
                                                       openModal(project.id)
                                                  }
                                             >
                                                  VER TRABAJOS
                                             </button>
                                        </div>
                                   </article>
                              ))}
                         </div>

                         <button
                              className="projects__arrow"
                              onClick={handleNext}
                              aria-label="Trabajo siguiente"
                         >
                              ›
                         </button>
                    </div>
               </div>

               {selectedProject && (
                    <div className="projects-modal" onClick={closeModal}>
                         <div
                              className="projects-modal__content"
                              onClick={(e) => e.stopPropagation()}
                         >
                              <button
                                   className="projects-modal__close"
                                   onClick={closeModal}
                                   aria-label="Cerrar galería"
                              >
                                   ×
                              </button>

                              <h3 className="projects-modal__title">
                                   {selectedProject.title}
                              </h3>

                              <p className="projects-modal__description">
                                   {selectedProject.description}
                              </p>

                              <div className="projects-modal__gallery">
                                   {selectedProject.images.map(
                                        (image, index) => (
                                             <img
                                                  key={image}
                                                  className="projects-modal__image"
                                                  src={image}
                                                  alt={`${selectedProject.title} ${
                                                       index + 1
                                                  }`}
                                                  loading="lazy"
                                                  decoding="async"
                                                  onClick={() =>
                                                       openLightbox(image)
                                                  }
                                             />
                                        ),
                                   )}
                              </div>
                         </div>
                    </div>
               )}

               {selectedImage && (
                    <div className="lightbox" onClick={closeLightbox}>
                         <button
                              className="lightbox__close"
                              onClick={closeLightbox}
                              aria-label="Cerrar imagen ampliada"
                         >
                              ×
                         </button>

                         <img
                              src={selectedImage}
                              alt="Imagen ampliada"
                              className="lightbox__image"
                              onClick={(e) => e.stopPropagation()}
                         />
                    </div>
               )}
          </section>
     );
};
