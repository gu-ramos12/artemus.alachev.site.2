import { ImageWithFallback } from "./figma/ImageWithFallback";
import logoImage from "figma:asset/815a60be8412315e0a9158b66cd5bcb588dfb0a5.webp";

export function HeroSection() {
  return (
    <section
      className="w-full relative overflow-hidden"
      style={{ backgroundColor: "#F0F0F5" }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-20 py-12 sm:py-16 lg:py-24 relative">
        <div className="flex items-center justify-center">
          {/* Content */}
          <div className="z-10 text-center max-w-4xl">
            {/* Logo */}
            <img
              src={logoImage}
              alt="Artemus Alachev - Consultoria, Treinamento e Palestras"
              className="w-72 sm:w-96 lg:w-[28rem] h-auto mb-6 sm:mb-8 mx-auto"
            />

            <h1
              className="mb-4 sm:mb-6"
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                lineHeight: "1.2",
                color: "#002130",
              }}
            >
              Transforme a Cultura da Sua Empresa. Desenvolva Líderes e Equipes
              Extraordinários.
            </h1>

            <p
              className="mb-6 sm:mb-10"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(1rem, 2vw, 1.25rem)",
                lineHeight: "1.6",
                color: "#414141",
              }}
            >
              Idealizador do DNA Organizacional e Liderança Transformacional com
              mais de 30 anos de experiência ajudando empresas a alcançarem
              resultados excepcionais.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}