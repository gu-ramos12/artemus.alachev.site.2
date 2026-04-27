import { Users, TrendingUp, Target, GraduationCap, Sparkles } from "lucide-react";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  items: string[];
}

function ServiceCard({ icon, title, items }: ServiceCardProps) {
  return (
    <div
      className="rounded-2xl p-5 sm:p-6 lg:p-8 transition-shadow hover:shadow-xl flex flex-col sm:flex-row gap-4 sm:gap-6"
      style={{
        backgroundColor: "#FFFFFF",
        border: "1px solid #E6E6E6",
        boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
      }}
    >
      {/* Icon */}
      <div
        className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: "#3CC8C8" }}
      >
        <div style={{ color: "#002130" }}>{icon}</div>
      </div>

      {/* Content */}
      <div className="flex-1">
        {/* Title */}
        <h3
          className="mb-3 sm:mb-4"
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            fontSize: "clamp(1.125rem, 2vw, 1.5rem)",
            color: "#002130",
            lineHeight: "1.3",
          }}
        >
          {title}
        </h3>

        {/* Items List */}
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li
              key={index}
              className="flex items-start gap-2"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(0.875rem, 1.5vw, 0.9375rem)",
                color: "#414141",
                lineHeight: "1.6",
              }}
            >
              <span style={{ color: "#2D5589", marginTop: "4px", flexShrink: 0 }}>•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ServicesSection() {
  const services = [
    {
      icon: <Sparkles size={32} />,
      title: "Método DNA Organizacional",
      items: [
        "Diagnóstico Inicial e Pesquisa de Percepção",
        "Análise e Definição de Valores Autênticos",
        "Construção da Filosofia Empresarial",
        "Plano de Educação e Comunicação",
        "Implementação e Acompanhamento Contínuo",
      ],
    },
    {
      icon: <Users size={32} />,
      title: "Gestão de Cultura Organizacional",
      items: [
        "Filosofia Organizacional",
        "Educação e Comportamento",
        "Disseminação da Nova Cultura",
        "Entrega de Valor via Processos",
        "Reconhecimentos e Recompensas",
      ],
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Liderança Transformacional",
      items: [
        "Ferramentas para Liderança",
        "Comunicação Pacificadora",
        "Desenvolvimento de Equipes",
        "Resolução de Conflitos",
      ],
    },
    {
      icon: <Target size={32} />,
      title: "Promova-se em 6 Meses",
      items: [
        "Versão Profissional",
        "Versão Empresarial",
        "Metodologia Exclusiva",
        "Resultados Garantidos",
      ],
    },
    {
      icon: <GraduationCap size={32} />,
      title: "Universidade Corporativa",
      items: [
        "Identificação de Necessidades",
        "Formação de Trilhas",
        "Produção de Treinamentos",
        "Formação de Instrutores",
      ],
    },
  ];

  return (
    <section
      className="w-full"
      style={{ backgroundColor: "#DADADA" }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-20 py-12 sm:py-16 lg:py-24">
        {/* Section Header */}
        <div className="mb-8 sm:mb-12 lg:mb-16 text-center lg:text-left">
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
            Serviços Principais
          </h2>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 2vw, 1.25rem)",
              color: "#414141",
            }}
          >
            Soluções completas para transformação organizacional
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}