import { useState } from "react";
import { Award, Briefcase, ChevronDown, ChevronUp, Download, Globe, GraduationCap, Heart, Languages, Monitor, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { generateCV } from "@/utils/generateCV";

interface Position {
  role: string;
  company: string;
  location: string;
  period: string;
  tasks: string[];
}

const INITIAL_POSITIONS = 5;

export function Educator() {
  const { t, i18n } = useTranslation();
  const [downloading, setDownloading] = useState(false);
  const [showAllPositions, setShowAllPositions] = useState(false);
  const header = useScrollReveal();
  const photoSection = useScrollReveal({ threshold: 0.1 });
  const bioSection = useScrollReveal({ threshold: 0.1 });
  const experienceSection = useScrollReveal({ threshold: 0.05 });
  const banner = useScrollReveal();

  const highlights = [
    {
      icon: Award,
      value: "+20",
      labelKey: "educator.highlights.experience",
    },
    {
      icon: Globe,
      value: "4",
      labelKey: "educator.highlights.countries",
    },
    {
      icon: GraduationCap,
      value: "AMS",
      labelKey: "educator.highlights.certification",
    },
    {
      icon: Languages,
      value: "6",
      labelKey: "educator.highlights.languages",
    },
  ];

  const certifications = t("educator.certifications.items", { returnObjects: true }) as string[];
  const expertise = t("educator.expertise.items", { returnObjects: true }) as string[];
  const countries = t("educator.international.countries", { returnObjects: true }) as string[];
  const positions = t("educator.experience.positions", { returnObjects: true }) as Position[];
  const languages = t("educator.languages.items", { returnObjects: true }) as string[];
  const digitalSkills = t("educator.digitalSkills.items", { returnObjects: true }) as string[];

  const visiblePositions = showAllPositions ? positions : positions.slice(0, INITIAL_POSITIONS);
  const hasMore = positions.length > INITIAL_POSITIONS;

  return (
    <section id="educadora" className="py-16 sm:py-20 md:py-28 bg-bege-fundo">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div
          ref={header.ref}
          className={`text-center max-w-3xl mx-auto mb-12 sm:mb-16 scroll-reveal ${header.isVisible ? "visible" : ""}`}
        >
          <span className="font-inter text-coral uppercase tracking-wider text-xs sm:text-sm font-medium">
            {t("educator.tag")}
          </span>
          <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl text-cinza-texto mt-3 mb-4 sm:mb-6">
            {t("educator.name")}
          </h2>
          <p className="font-inter text-cinza-texto/80 leading-relaxed text-sm sm:text-base">
            {t("educator.title")}
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left Column - Photo & Highlights */}
          <div
            ref={photoSection.ref}
            className={`space-y-8 scroll-reveal-left ${photoSection.isVisible ? "visible" : ""}`}
          >
            {/* Photo */}
            <div className="relative max-w-md mx-auto lg:mx-0">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-white shadow-lg">
                <img
                  src="/roberta_carreira_perfil.jpg"
                  alt={t("educator.name")}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
                <a
                  href="https://www.instagram.com/anacunha__"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-4 text-[11px] text-white/80 hover:text-white font-inter tracking-wide drop-shadow-md transition-colors"
                >
                  Fotografia por Ana Cunha
                </a>
              </div>
              {/* Decorative Element */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-coral/20 rounded-full -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-verde-pastel/30 rounded-full -z-10" />
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0">
              {highlights.map((item, index) => (
                <div
                  key={item.labelKey}
                  className="bg-white rounded-2xl p-4 text-center card-hover-lift"
                  style={{
                    transition: "opacity 0.5s ease-out, transform 0.3s ease, box-shadow 0.3s ease",
                    transitionDelay: photoSection.isVisible ? `${(index + 1) * 100}ms` : "0ms",
                    opacity: photoSection.isVisible ? 1 : 0,
                    transform: photoSection.isVisible ? "translateY(0)" : "translateY(20px)",
                  }}
                >
                  <item.icon className="w-5 h-5 text-coral mx-auto mb-2" />
                  <p className="font-playfair text-2xl text-cinza-texto font-semibold">
                    {item.value}
                  </p>
                  <p className="font-inter text-cinza-texto/60 text-xs mt-1">
                    {t(item.labelKey)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Bio & Details */}
          <div
            ref={bioSection.ref}
            className={`space-y-8 scroll-reveal-right ${bioSection.isVisible ? "visible" : ""}`}
          >
            {/* Bio */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm card-hover-lift">
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-5 h-5 text-coral" />
                <h3 className="font-playfair text-xl text-cinza-texto font-medium">
                  {t("educator.profile.title")}
                </h3>
              </div>
              <div className="space-y-4 font-inter text-cinza-texto/80 text-sm sm:text-base leading-relaxed">
                <p dangerouslySetInnerHTML={{ __html: t("educator.profile.bio1") }} />
                <p dangerouslySetInnerHTML={{ __html: t("educator.profile.bio2") }} />
                <p dangerouslySetInnerHTML={{ __html: t("educator.profile.bio3") }} />
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm card-hover-lift">
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="w-5 h-5 text-verde-pastel" />
                <h3 className="font-playfair text-xl text-cinza-texto font-medium">
                  {t("educator.certifications.title")}
                </h3>
              </div>
              <ul className="space-y-3">
                {certifications.map((cert, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-coral rounded-full mt-2 flex-shrink-0" />
                    <span className="font-inter text-cinza-texto/80 text-sm sm:text-base">
                      {cert}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Expertise */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm card-hover-lift">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-5 h-5 text-amarelo" />
                <h3 className="font-playfair text-xl text-cinza-texto font-medium">
                  {t("educator.expertise.title")}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {expertise.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-bege-fundo px-3 py-2 rounded-full font-inter text-cinza-texto/80 text-xs sm:text-sm hover:bg-coral/15 hover:text-coral transition-colors duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Professional Experience Timeline */}
        <div
          ref={experienceSection.ref}
          className={`mt-12 sm:mt-16 max-w-4xl mx-auto scroll-reveal ${experienceSection.isVisible ? "visible" : ""}`}
        >
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="w-6 h-6 text-coral" />
            <h3 className="font-playfair text-2xl sm:text-3xl text-cinza-texto font-medium">
              {t("educator.experience.title")}
            </h3>
          </div>

          <div className="relative pl-8 sm:pl-10">
            {/* Timeline line */}
            <div className="absolute left-[9px] sm:left-[11px] top-3 bottom-0 w-[2px] bg-gradient-to-b from-coral/30 via-coral/20 to-coral/5" />

            <div className="space-y-0">
              {visiblePositions.map((pos, index) => (
                <div
                  key={index}
                  className="relative pb-8 last:pb-0"
                  style={{
                    opacity: experienceSection.isVisible ? 1 : 0,
                    transform: experienceSection.isVisible ? "translateY(0)" : "translateY(20px)",
                    transition: "opacity 0.5s ease-out, transform 0.5s ease-out",
                    transitionDelay: experienceSection.isVisible ? `${Math.min(index * 100, 500)}ms` : "0ms",
                  }}
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-8 sm:-left-10 top-3 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-coral/30 bg-bege-fundo flex items-center justify-center">
                    <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-coral" />
                  </div>

                  <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-transparent hover:border-coral/10">
                    {/* Period badge */}
                    <span className="inline-block bg-coral/10 text-coral font-inter text-[11px] sm:text-xs font-medium px-3 py-1 rounded-full mb-2">
                      {pos.period}
                    </span>
                    <h4 className="font-playfair text-base sm:text-lg text-cinza-texto font-medium leading-snug">
                      {pos.role}
                    </h4>
                    {(pos.company || pos.location) && (
                      <p className="font-inter text-cinza-texto/60 text-xs sm:text-sm mt-1">
                        {[pos.company, pos.location].filter(Boolean).join(" — ")}
                      </p>
                    )}
                    {pos.tasks.length > 0 && (
                      <ul className="mt-3 space-y-1.5">
                        {pos.tasks.map((task, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-coral/40 rounded-full mt-1.5 flex-shrink-0" />
                            <span className="font-inter text-cinza-texto/70 text-xs sm:text-sm leading-relaxed">
                              {task}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Fade overlay when collapsed */}
            {hasMore && !showAllPositions && (
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-bege-fundo to-transparent pointer-events-none" />
            )}

            {/* Show more/less button */}
            {hasMore && (
              <div className="mt-4 text-center relative z-10">
                <button
                  onClick={() => setShowAllPositions(!showAllPositions)}
                  className="inline-flex items-center gap-2 font-inter text-sm font-medium px-5 py-2.5 rounded-full border border-coral/30 text-coral hover:bg-coral hover:text-white transition-all duration-300"
                >
                  {showAllPositions ? (
                    <>
                      <ChevronUp className="w-4 h-4" />
                      {t("educator.experience.showLess")}
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-4 h-4" />
                      {t("educator.experience.showMore", { count: positions.length })}
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Languages & Digital Skills row */}
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mt-10">
            {/* Languages */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Languages className="w-4 h-4 text-azul-suave" />
                <h4 className="font-playfair text-base text-cinza-texto font-medium">
                  {t("educator.languages.title")}
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang, i) => (
                  <span
                    key={i}
                    className="bg-azul-suave/10 px-3 py-1.5 rounded-full font-inter text-cinza-texto/80 text-xs"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Digital Skills */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Monitor className="w-4 h-4 text-verde-pastel" />
                <h4 className="font-playfair text-base text-cinza-texto font-medium">
                  {t("educator.digitalSkills.title")}
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {digitalSkills.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-verde-pastel/10 px-3 py-1.5 rounded-full font-inter text-cinza-texto/80 text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* International Experience Banner */}
        <div
          ref={banner.ref}
          className={`mt-12 sm:mt-16 bg-gradient-to-r from-coral/10 via-verde-pastel/10 to-azul-suave/10 rounded-3xl p-6 sm:p-8 text-center scroll-reveal-scale ${banner.isVisible ? "visible" : ""}`}
        >
          <h3 className="font-playfair text-lg sm:text-xl text-cinza-texto mb-3">
            {t("educator.international.title")}
          </h3>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            {countries.map((country, index) => (
              <div key={index} className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-coral" />
                <span className="font-inter text-cinza-texto/80 text-sm sm:text-base">
                  {country}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 font-inter text-cinza-texto/60 text-sm max-w-2xl mx-auto">
            {t("educator.international.description")}
          </p>
          <button
            onClick={async () => {
              setDownloading(true);
              try {
                await generateCV(t, i18n.language);
              } finally {
                setDownloading(false);
              }
            }}
            disabled={downloading}
            className="mt-6 inline-flex items-center gap-2 bg-coral text-white font-inter text-sm font-medium px-6 py-3 rounded-full hover:bg-coral/90 transition-colors disabled:opacity-50"
          >
            {downloading ? (
              <span className="animate-spin">⏳</span>
            ) : (
              <Download className="w-4 h-4" />
            )}
            {t("educator.downloadCV")}
          </button>
        </div>
      </div>
    </section>
  );
}
