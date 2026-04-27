import { useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import doceVenenoLogo from "figma:asset/eaa4d65fae332f519e52fe1cd8b4f469c5abb619.webp";
import doceVenenoDepoimento from "figma:asset/c6ac8429c08cdf8a4bf4180fa06a4320c9a750b6.webp";
import redeBomLugarLogo from "figma:asset/df98878db4c9b05636b59bdbf494fe0dcf63efba.webp";
import redeBomLugarDepoimentoFernando from "figma:asset/7d5fd01f2afece30fb79b14932259016e7ccb6ef.webp";
import redeBomLugarDepoimentoRonaldo from "figma:asset/dcbeaa30110b6717eebeda6f43cf8eeb3208a6fb.webp";
import acquaMaisLogo from "figma:asset/0938fd13d5aaa172c945c9868a0a93957791de3c.webp";
import depoimentoFernanda from "figma:asset/f23a9a43d5db57428cb3dfc3773df1d115366206.webp";
import depoimentoAmanda from "figma:asset/af86248bef8756ace561173af6389f1a98a78cbf.webp";
import depoimentoMarcio from "figma:asset/006155e5f402a0f5dabaecca7824d76d381125bf.webp";
import depoimentoSidneia from "figma:asset/47a8a9662f162efae2692660c127864b6a7b5b32.webp";

interface ImageSlide {
  thumbnailUrl: string;
  expandedUrl: string;
  alt: string;
  caption?: string;
  company?: string;
}

export function TestimonialsSection() {
  const sliderRef = useRef<Slider>(null);
  const [expandedImage, setExpandedImage] = useState<ImageSlide | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const images: ImageSlide[] = [
    {
      thumbnailUrl: doceVenenoLogo,
      expandedUrl: doceVenenoDepoimento,
      alt: "Depoimento Doce Veneno - Bia, Sonia e Pink",
      caption: "O método foi como levar a empresa para o divã. Foi realmente uma terapia, mas só que não individual e sim de toda empresa.",
      company: "Doce Veneno",
    },
    {
      thumbnailUrl: redeBomLugarLogo,
      expandedUrl: redeBomLugarDepoimentoFernando,
      alt: "Depoimento Rede Bom Lugar - Fernando Lopes",
      caption: "Éramos uma empresa familiar nos moldes antigos. Com o Projeto DNA, reestruturamos todos os setores e o que mais nos surpreendeu foi a evolução do operacional.",
      company: "Rede Bom Lugar - Fernando",
    },
    {
      thumbnailUrl: redeBomLugarLogo,
      expandedUrl: depoimentoMarcio,
      alt: "Depoimento Márcio Yoshikazu Une - Rede Bom Lugar",
      caption: "Com o projeto nós conseguimos desenhar melhor a empresa, criar processos e mostrar que todos são importantes e fazer parte de um todo.",
      company: "Rede Bom Lugar - Márcio",
    },
    {
      thumbnailUrl: redeBomLugarLogo,
      expandedUrl: depoimentoFernanda,
      alt: "Depoimento Fernanda Serrano Cechetti - Rede Bom Lugar",
      caption: "O trabalho conduzido pelo Artemus foi um divisor de águas na forma como enxergamos nossa cultura e liderança.",
      company: "Rede Bom Lugar - Fernanda",
    },
    {
      thumbnailUrl: redeBomLugarLogo,
      expandedUrl: redeBomLugarDepoimentoRonaldo,
      alt: "Depoimento Rede Bom Lugar - Ronaldo Santana",
      caption: "A transformação que vivenciamos foi extraordinária. O Método DNA não apenas identificou nossa essência, mas nos guiou para uma cultura organizacional autêntica.",
      company: "Rede Bom Lugar - Ronaldo",
    },
    {
      thumbnailUrl: redeBomLugarLogo,
      expandedUrl: depoimentoAmanda,
      alt: "Depoimento Amanda Fernandes - Rede Bom Lugar",
      caption: "Obtive maior confiança para liderar, desenvolvi habilidades de comunicação e influência, me senti mais segura nas tomadas de decisões.",
      company: "Rede Bom Lugar - Amanda",
    },
    {
      thumbnailUrl: acquaMaisLogo,
      expandedUrl: depoimentoSidneia,
      alt: "Depoimento Sidnéia A.C. Wodevotzky - Acqua Mais Academia",
      caption: "Nossa experiência com o Método DNA foi transformadora, pois não apenas identificou nossa essência, mas nos guiou para uma cultura organizacional que reflete nossos valores.",
      company: "Acqua Mais Academia",
    },
  ];

  const handleNextImage = () => {
    if (expandedIndex !== null) {
      const nextIndex = (expandedIndex + 1) % images.length;
      setExpandedIndex(nextIndex);
      setExpandedImage(images[nextIndex]);
    }
  };

  const handlePrevImage = () => {
    if (expandedIndex !== null) {
      const prevIndex = (expandedIndex - 1 + images.length) % images.length;
      setExpandedIndex(prevIndex);
      setExpandedImage(images[prevIndex]);
    }
  };

  const handleCloseModal = () => {
    setExpandedImage(null);
    setExpandedIndex(null);
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
    ],
  };

  return (
    <section
      id="casos-de-sucesso"
      className="w-full relative overflow-hidden"
      style={{ backgroundColor: "#F0F0F5" }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-20 py-12 sm:py-16 lg:py-24 relative z-10">
        {/* Section Header */}
        <div className="mb-8 sm:mb-12 lg:mb-16 text-center">
          <h2
            className="mb-3 sm:mb-4"
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              fontSize: "clamp(2rem, 5vw, 3rem)",
              lineHeight: "1.2",
              color: "#002130",
            }}
          >
            CASOS DE SUCESSO
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 2vw, 1.125rem)",
              lineHeight: "1.6",
              color: "#414141",
            }}
          >
            Momentos compartilhados por quem já vivenciou a transformação
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Custom Navigation Buttons */}
          <button
            onClick={() => sliderRef.current?.slickPrev()}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 hidden sm:flex"
            style={{
              backgroundColor: "#2D5589",
              color: "#FFFFFF",
              boxShadow: "0 4px 12px rgba(45, 85, 137, 0.3)",
            }}
            aria-label="Anterior"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={() => sliderRef.current?.slickNext()}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 hidden sm:flex"
            style={{
              backgroundColor: "#2D5589",
              color: "#FFFFFF",
              boxShadow: "0 4px 12px rgba(45, 85, 137, 0.3)",
            }}
            aria-label="Próximo"
          >
            <ChevronRight size={24} />
          </button>

          {/* Carousel */}
          <div className="px-0 sm:px-4 lg:px-12">
            <Slider ref={sliderRef} {...settings}>
              {images.map((image, index) => (
                <div key={index} className="px-2 sm:px-3">
                  <div
                    className="relative group cursor-pointer"
                    onClick={() => {
                      setExpandedImage(image);
                      setExpandedIndex(index);
                    }}
                  >
                    {/* Image Container */}
                    <div
                      className="relative overflow-hidden rounded-xl sm:rounded-2xl"
                      style={{
                        aspectRatio: "16/10",
                        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
                      }}
                    >
                      <img
                        src={image.thumbnailUrl}
                        alt={image.alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Gradient Overlay */}
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,33,48,0.7) 100%)",
                        }}
                      />

                      {/* Company Name */}
                      {image.company && (
                        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-6">
                          <p
                            style={{
                              fontFamily: "var(--font-heading)",
                              fontSize: "clamp(0.9375rem, 1.5vw, 1.25rem)",
                              lineHeight: "1.5",
                              color: "#FFFFFF",
                              fontWeight: 700,
                            }}
                          >
                            {image.company}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>

        {/* Custom Dots Styling */}
        <style>{`
          .slick-dots {
            bottom: -40px;
          }
          .slick-dots li button:before {
            font-size: 12px;
            color: #2D5589;
            opacity: 0.3;
          }
          .slick-dots li.slick-active button:before {
            color: #2D5589;
            opacity: 1;
          }
        `}</style>
      </div>

      {/* Expanded Image Modal */}
      {expandedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          style={{
            backgroundColor: "rgba(0, 33, 48, 0.95)",
          }}
          onClick={handleCloseModal}
        >
          {/* Close Button */}
          <button
            className="absolute top-4 right-4 sm:top-8 sm:right-8 w-12 h-12 rounded-full flex items-center justify-center transition-opacity hover:opacity-80 z-10"
            style={{
              backgroundColor: "#FFFFFF",
              color: "#002130",
            }}
            onClick={handleCloseModal}
            aria-label="Fechar"
          >
            <X size={24} />
          </button>

          {/* Image Container */}
          <div
            className="max-w-6xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {Array.isArray(expandedImage.expandedUrl) ? (
              expandedImage.expandedUrl.map((url, idx) => (
                <img
                  key={idx}
                  src={url}
                  alt={expandedImage.alt}
                  className="w-full h-auto rounded-2xl"
                  style={{
                    maxHeight: "90vh",
                    objectFit: "contain",
                    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4)",
                  }}
                />
              ))
            ) : (
              <img
                src={expandedImage.expandedUrl}
                alt={expandedImage.alt}
                className="w-full h-auto rounded-2xl"
                style={{
                  maxHeight: "90vh",
                  objectFit: "contain",
                  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4)",
                }}
              />
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 left-4 sm:left-8">
            <button
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{
                backgroundColor: "#2D5589",
                color: "#FFFFFF",
                boxShadow: "0 4px 12px rgba(45, 85, 137, 0.3)",
              }}
              onClick={(e) => {
                e.stopPropagation();
                handlePrevImage();
              }}
              aria-label="Anterior"
            >
              <ChevronLeft size={24} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-4 sm:right-8">
            <button
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{
                backgroundColor: "#2D5589",
                color: "#FFFFFF",
                boxShadow: "0 4px 12px rgba(45, 85, 137, 0.3)",
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleNextImage();
              }}
              aria-label="Próximo"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}