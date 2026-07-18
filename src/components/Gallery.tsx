import { useState, useEffect, useCallback } from "react";
import { Camera, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const galleryImages = [
  { src: "/gallery/gallery-01.jpg", alt: "Children collaborating on a peace dove mural" },
  { src: "/gallery/gallery-02.jpg", alt: "Montessori alphabet activity with children" },
  { src: "/gallery/gallery-03.jpg", alt: "Children lying in a joyful circle together" },
  { src: "/gallery/gallery-04.jpg", alt: "Learning mathematics with Montessori golden bead material" },
  { src: "/gallery/gallery-05.jpg", alt: "Children's yoga session with colorful mats" },
  { src: "/gallery/gallery-06.jpg", alt: "Large-scale collaborative art painting" },
  { src: "/gallery/gallery-07.jpg", alt: "Hands-on art with paint — creativity in action" },
  { src: "/gallery/gallery-08.jpg", alt: "Circle time in the Montessori classroom" },
  { src: "/gallery/gallery-09.jpg", alt: "Sensorial and craft activities" },
  { src: "/gallery/gallery-10.jpg", alt: "Outdoor story time in nature" },
  { src: "/gallery/gallery-11.jpg", alt: "Geography and cultural studies with globe and flags" },
  { src: "/gallery/gallery-12.jpg", alt: "Building and construction learning" },
  { src: "/gallery/gallery-13.jpg", alt: "Playful activity with toddlers" },
  { src: "/gallery/gallery-14.jpg", alt: "Gardening and nature education" },
  { src: "/gallery/gallery-15.jpg", alt: "Costume day storytime" },
  { src: "/gallery/gallery-16.jpg", alt: "Featured in education magazine with pupils" },
  { src: "/gallery/gallery-17.jpg", alt: "Montessori teacher article feature" },
  { src: "/gallery/gallery-18.jpg", alt: "Parent workshop and community" },
  { src: "/gallery/gallery-19.jpg", alt: "Montessori hands-on activity with educator and child" },
  { src: "/gallery/gallery-20.jpg", alt: "Family puzzle activity with Montessori materials" },
  { src: "/gallery/gallery-21.jpg", alt: "Child exploring Montessori tower and box materials" },
  { src: "/testimonials/tomas-1.jpg", alt: "Former pupil Tomas as a young child in the Pink Class — practical life, sensorial and language activities" },
  { src: "/testimonials/tomas-2.jpg", alt: "Teacher Roberta with her former pupil Tomas" },
];

function Lightbox({
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: {
  images: typeof galleryImages;
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-cinza-texto/90 backdrop-blur-sm" onClick={onClose} />

      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        aria-label="Close"
      >
        <X className="w-6 h-6 text-white" />
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-2 sm:left-6 z-10 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        aria-label="Previous"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-2 sm:right-6 z-10 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        aria-label="Next"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </button>

      <div className="relative max-w-5xl max-h-[85vh] mx-4 sm:mx-8" onClick={(e) => e.stopPropagation()}>
        <img
          src={images[currentIndex].src}
          alt={images[currentIndex].alt}
          className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
        />
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
        <span className="font-inter text-white/70 text-sm bg-black/30 px-4 py-1.5 rounded-full">
          {currentIndex + 1} / {images.length}
        </span>
      </div>
    </div>
  );
}

export function Gallery() {
  const { t } = useTranslation();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const header = useScrollReveal();
  const featured = useScrollReveal({ threshold: 0.1 });
  const grid = useScrollReveal({ threshold: 0.05 });
  const quote = useScrollReveal();

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev > 0 ? prev - 1 : galleryImages.length - 1) : null
    );
  }, []);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev < galleryImages.length - 1 ? prev + 1 : 0) : null
    );
  }, []);

  const featuredImage = galleryImages[0];
  const masonryImages = galleryImages.slice(1);

  return (
    <section id="galeria" className="py-16 sm:py-20 md:py-28 bg-bege-fundo">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div
          ref={header.ref}
          className={`text-center max-w-3xl mx-auto mb-12 sm:mb-16 scroll-reveal ${header.isVisible ? "visible" : ""}`}
        >
          <span className="font-inter text-coral uppercase tracking-wider text-xs sm:text-sm font-medium">
            {t("gallery.tag")}
          </span>
          <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl text-cinza-texto mt-3 mb-4 sm:mb-6">
            {t("gallery.title")}
          </h2>
          <p className="font-inter text-cinza-texto/80 leading-relaxed text-sm sm:text-base">
            {t("gallery.description")}
          </p>
        </div>

        {/* Featured Image */}
        <div
          ref={featured.ref}
          className={`mb-6 sm:mb-8 scroll-reveal-scale ${featured.isVisible ? "visible" : ""}`}
        >
          <div
            className="relative rounded-3xl overflow-hidden cursor-pointer group max-w-5xl mx-auto shadow-sm"
            onClick={() => setLightboxIndex(0)}
          >
            <img
              src={featuredImage.src}
              alt={featuredImage.alt}
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500 rounded-3xl" />
            <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-4">
              <Camera className="w-5 h-5 text-white/80" />
            </div>
          </div>
        </div>

        {/* Masonry Grid */}
        <div
          ref={grid.ref}
          className="columns-2 md:columns-3 gap-3 sm:gap-4 max-w-5xl mx-auto"
        >
          {masonryImages.map((image, index) => (
            <div
              key={index}
              className="break-inside-avoid mb-3 sm:mb-4 rounded-2xl overflow-hidden cursor-pointer group shadow-sm"
              onClick={() => setLightboxIndex(index + 1)}
              style={{
                opacity: grid.isVisible ? 1 : 0,
                transform: grid.isVisible ? "translateY(0)" : "translateY(30px)",
                transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
                transitionDelay: grid.isVisible
                  ? `${Math.min(index * 80, 800)}ms`
                  : "0ms",
              }}
            >
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>

        {/* Montessori Quote */}
        <div
          ref={quote.ref}
          className={`text-center mt-12 sm:mt-16 max-w-2xl mx-auto scroll-reveal ${quote.isVisible ? "visible" : ""}`}
        >
          <p className="font-playfair text-cinza-texto/50 text-sm sm:text-base italic leading-relaxed">
            &ldquo;{t("gallery.quote")}&rdquo;
          </p>
          <p className="font-inter text-cinza-texto/40 text-xs sm:text-sm mt-2">
            — {t("gallery.quoteAuthor")}
          </p>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={galleryImages}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </section>
  );
}
