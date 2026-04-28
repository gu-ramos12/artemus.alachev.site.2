import { Mail, Phone, MapPin, Clock, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useState } from "react";

// 🔧 Substitua pelo seu endpoint Formspree (formato: https://formspree.io/f/XXXXXXXX)
// Você também pode definir VITE_FORMSPREE_ENDPOINT nas variáveis de ambiente da Vercel.
const FORMSPREE_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_ENDPOINT ||
  "https://formspree.io/f/SEU_ID_AQUI";

type Status = "idle" | "loading" | "success" | "error";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    role: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formData,
          _subject: `Novo contato pelo site — ${formData.name}`,
        }),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          role: "",
          service: "",
          message: "",
        });
      } else {
        const data = await response.json().catch(() => ({}));
        const msg =
          data?.errors?.[0]?.message ||
          "Não foi possível enviar a mensagem. Tente novamente em instantes.";
        setStatus("error");
        setErrorMessage(msg);
      }
    } catch {
      setStatus("error");
      setErrorMessage("Erro de conexão. Verifique sua internet e tente novamente.");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const isLoading = status === "loading";

  return (
    <section id="contato" className="w-full" style={{ backgroundColor: "#FFFFFF" }}>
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
            Entre em Contato
          </h2>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 2vw, 1.25rem)",
              color: "#414141",
            }}
          >
            Estamos prontos para ajudar sua empresa a alcançar novos patamares
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left - Contact Info */}
          <div>
            <h3
              className="mb-6 sm:mb-8 text-center lg:text-left"
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 600,
                fontSize: "clamp(1.25rem, 2vw, 1.5rem)",
                color: "#002130",
              }}
            >
              Informações de Contato
            </h3>

            <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-10">
              {/* Email */}
              <div className="flex items-start gap-3 sm:gap-4">
                <div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "#3CC8C8" }}
                >
                  <Mail size={20} style={{ color: "#002130" }} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-body)",
                      fontWeight: 600,
                      fontSize: "clamp(0.9375rem, 1.5vw, 1rem)",
                      color: "#002130",
                      marginBottom: "4px",
                    }}
                  >
                    Email
                  </div>
                  <a
                    href="mailto:artemusalachev@gmail.com"
                    className="hover:underline"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "clamp(0.875rem, 1.5vw, 0.9375rem)",
                      color: "#2D5589",
                    }}
                  >
                    artemusalachev@gmail.com
                  </a>
                </div>
              </div>

              {/* Telephone */}
              <div className="flex items-start gap-3 sm:gap-4">
                <div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "#3CC8C8" }}
                >
                  <Phone size={20} style={{ color: "#002130" }} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-body)",
                      fontWeight: 600,
                      fontSize: "clamp(0.9375rem, 1.5vw, 1rem)",
                      color: "#002130",
                      marginBottom: "4px",
                    }}
                  >
                    Telefone
                  </div>
                  <a
                    href="https://wa.me/5515997228600"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "clamp(0.875rem, 1.5vw, 0.9375rem)",
                      color: "#2D5589",
                    }}
                  >
                    +55 (15) 99722-8600
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "#3CC8C8" }}
                >
                  <MapPin size={20} style={{ color: "#002130" }} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-body)",
                      fontWeight: 600,
                      fontSize: "clamp(0.9375rem, 1.5vw, 1rem)",
                      color: "#002130",
                      marginBottom: "4px",
                    }}
                  >
                    Localização
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "clamp(0.875rem, 1.5vw, 0.9375rem)",
                      color: "#414141",
                    }}
                  >
                    Sorocaba, SP
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "#3CC8C8" }}
                >
                  <Clock size={20} style={{ color: "#002130" }} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-body)",
                      fontWeight: 600,
                      fontSize: "clamp(0.9375rem, 1.5vw, 1rem)",
                      color: "#002130",
                      marginBottom: "4px",
                    }}
                  >
                    Horário de Atendimento
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "clamp(0.875rem, 1.5vw, 0.9375rem)",
                      color: "#414141",
                    }}
                  >
                    Segunda a Sexta: 9h às 18h
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block mb-2"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    fontSize: "clamp(0.875rem, 1.5vw, 0.9375rem)",
                    color: "#002130",
                  }}
                >
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg disabled:opacity-60"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "clamp(0.9375rem, 1.5vw, 1rem)",
                    border: "2px solid #E6E6E6",
                    outline: "none",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#2D5589")}
                  onBlur={(e) => (e.target.style.borderColor = "#E6E6E6")}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block mb-2"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    fontSize: "clamp(0.875rem, 1.5vw, 0.9375rem)",
                    color: "#002130",
                  }}
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg disabled:opacity-60"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "clamp(0.9375rem, 1.5vw, 1rem)",
                    border: "2px solid #E6E6E6",
                    outline: "none",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#2D5589")}
                  onBlur={(e) => (e.target.style.borderColor = "#E6E6E6")}
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block mb-2"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    fontSize: "clamp(0.875rem, 1.5vw, 0.9375rem)",
                    color: "#002130",
                  }}
                >
                  Telefone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg disabled:opacity-60"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "clamp(0.9375rem, 1.5vw, 1rem)",
                    border: "2px solid #E6E6E6",
                    outline: "none",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#2D5589")}
                  onBlur={(e) => (e.target.style.borderColor = "#E6E6E6")}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="company"
                    className="block mb-2"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontWeight: 600,
                      fontSize: "clamp(0.875rem, 1.5vw, 0.9375rem)",
                      color: "#002130",
                    }}
                  >
                    Empresa
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg disabled:opacity-60"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "clamp(0.9375rem, 1.5vw, 1rem)",
                      border: "2px solid #E6E6E6",
                      outline: "none",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#2D5589")}
                    onBlur={(e) => (e.target.style.borderColor = "#E6E6E6")}
                  />
                </div>

                <div>
                  <label
                    htmlFor="role"
                    className="block mb-2"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontWeight: 600,
                      fontSize: "clamp(0.875rem, 1.5vw, 0.9375rem)",
                      color: "#002130",
                    }}
                  >
                    Cargo
                  </label>
                  <input
                    type="text"
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg disabled:opacity-60"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "clamp(0.9375rem, 1.5vw, 1rem)",
                      border: "2px solid #E6E6E6",
                      outline: "none",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#2D5589")}
                    onBlur={(e) => (e.target.style.borderColor = "#E6E6E6")}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="block mb-2"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    fontSize: "clamp(0.875rem, 1.5vw, 0.9375rem)",
                    color: "#002130",
                  }}
                >
                  Serviço de Interesse
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg disabled:opacity-60"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "clamp(0.9375rem, 1.5vw, 1rem)",
                    border: "2px solid #E6E6E6",
                    outline: "none",
                    cursor: "pointer",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#2D5589")}
                  onBlur={(e) => (e.target.style.borderColor = "#E6E6E6")}
                >
                  <option value="">Selecione um serviço</option>
                  <option value="cultura">Gestão de Cultura Organizacional</option>
                  <option value="lideranca">Liderança Transformacional</option>
                  <option value="promova">Promova-se em 6 Meses</option>
                  <option value="universidade">Universidade Corporativa</option>
                  <option value="outro">Outro</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block mb-2"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    fontSize: "clamp(0.875rem, 1.5vw, 0.9375rem)",
                    color: "#002130",
                  }}
                >
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  disabled={isLoading}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg resize-none disabled:opacity-60"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "clamp(0.9375rem, 1.5vw, 1rem)",
                    border: "2px solid #E6E6E6",
                    outline: "none",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#2D5589")}
                  onBlur={(e) => (e.target.style.borderColor = "#E6E6E6")}
                />
              </div>

              {/* Honeypot anti-spam — invisível para usuários reais */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                style={{ display: "none" }}
              />

              <button
                type="submit"
                disabled={isLoading}
                className="w-full px-6 sm:px-8 py-3 sm:py-4 rounded-lg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70 flex items-center justify-center gap-2"
                style={{
                  backgroundColor: "#2D5589",
                  color: "#FFFFFF",
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
                }}
              >
                {isLoading && <Loader2 size={20} className="animate-spin" />}
                {isLoading ? "Enviando..." : "Enviar Mensagem"}
              </button>

              {/* Mensagens de status */}
              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-3 p-4 rounded-lg"
                  style={{
                    backgroundColor: "#E8F8F0",
                    border: "1px solid #2DD4A0",
                  }}
                >
                  <CheckCircle2 size={20} style={{ color: "#0E8A5F", flexShrink: 0, marginTop: 2 }} />
                  <div
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "clamp(0.875rem, 1.5vw, 0.9375rem)",
                      color: "#0E8A5F",
                    }}
                  >
                    <strong>Mensagem enviada com sucesso!</strong>
                    <br />
                    Entraremos em contato em breve.
                  </div>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-3 p-4 rounded-lg"
                  style={{
                    backgroundColor: "#FDECEC",
                    border: "1px solid #E5484D",
                  }}
                >
                  <AlertCircle size={20} style={{ color: "#C92B2B", flexShrink: 0, marginTop: 2 }} />
                  <div
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "clamp(0.875rem, 1.5vw, 0.9375rem)",
                      color: "#C92B2B",
                    }}
                  >
                    {errorMessage}
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
